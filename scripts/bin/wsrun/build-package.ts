#!/usr/bin/env -S node --import tsx
import path from 'node:path';
import { rm } from 'node:fs/promises';
import pLimit from 'p-limit';
import isCI from 'is-ci';
import execa from 'execa';
import { build, createTemporaryTSConfigFile, emitTypes } from '../../utils/esbuild';
import { runAsyncProcess } from '../../utils/run-async-process';

function getExternalsFromPkgJson(pkgJson: any): string[] {
  const dependencies = Object.keys(pkgJson.dependencies || []);
  const peerDependencies = Object.keys(pkgJson.peerDependencies || []);
  const includes = pkgJson.externals?.include || [];
  const excludes = pkgJson.externals?.exclude || [];

  const defaultExternals = [...dependencies, ...peerDependencies, ...includes];

  return defaultExternals.filter(dep => !excludes.includes(dep));
}

function getAliasesFromPkgJson(pkgJson: any): Record<string, string> {
  return pkgJson.esbuildAliases || {};
}

async function cjs(watch?: AbortSignal) {
  const pkgJson = require(`${process.cwd()}/package.json`);
  await build({
    watch,
    format: 'cjs',
    target: pkgJson.target,
    output: pkgJson.exports?.require ?? pkgJson.main,
    externals: getExternalsFromPkgJson(pkgJson),
    aliases: getAliasesFromPkgJson(pkgJson),
    sourcemap: true,
  });
}

async function esm(watch?: AbortSignal) {
  const pkgJson = require(`${process.cwd()}/package.json`);
  const entry = pkgJson.exports?.import ?? pkgJson.exports?.['.']?.import;
  const output = pkgJson.module ?? entry;
  const options = {
    watch,
    format: 'esm' as const,
    target: pkgJson.target,
    externals: getExternalsFromPkgJson(pkgJson),
    aliases: getAliasesFromPkgJson(pkgJson),
    sourcemap: true,
  };

  if (!entry || path.resolve(entry) === path.resolve(output)) {
    await build({ ...options, output });
  } else if (path.dirname(path.resolve(entry)) === path.dirname(path.resolve(output))) {
    await build({ ...options, output, siblingOutput: entry });
  } else {
    // Different directories require different relative source paths.
    await Promise.all([build({ ...options, output }), build({ ...options, output: entry })]);
  }
}

async function cdn(watch?: AbortSignal) {
  const pkgJson = require(`${process.cwd()}/package.json`);

  if (pkgJson.cdnGlobalName) {
    // For CDN targets outside of `magic-sdk` itself,
    // we assume `magic-sdk` & `@magic-sdk/provider` are external/global.
    // Also externalize peerDependencies since consumers must provide them.
    const isMagicSDK = process.cwd().endsWith('packages/magic-sdk');
    const peerDeps = Object.keys(pkgJson.peerDependencies || {});
    const externals = isMagicSDK ? ['none'] : ['magic-sdk', '@magic-sdk/provider', ...peerDeps];
    const globals = isMagicSDK ? undefined : { 'magic-sdk': 'Magic', '@magic-sdk/provider': 'Magic' };

    await build({
      watch,
      format: 'iife',
      target: 'browser',
      output: pkgJson.jsdelivr,
      name: pkgJson.cdnGlobalName,
      externals,
      globals,
      sourcemap: false,
    });
  }
}

async function reactNativeBareHybridExtension(watch?: AbortSignal) {
  const pkgJson = require(`${process.cwd()}/package.json`);

  await build({
    watch,
    format: 'cjs',
    target: pkgJson.target,
    output: pkgJson['react-native-bare'],
    externals: getExternalsFromPkgJson(pkgJson),
    aliases: getAliasesFromPkgJson(pkgJson),
    sourcemap: true,
  });
}

async function reactNativeExpoHybridExtension(watch?: AbortSignal) {
  const pkgJson = require(`${process.cwd()}/package.json`);

  await build({
    watch,
    format: 'cjs',
    target: pkgJson.target,
    output: pkgJson['react-native-expo'],
    externals: getExternalsFromPkgJson(pkgJson),
    aliases: getAliasesFromPkgJson(pkgJson),
    sourcemap: true,
  });
}

async function main() {
  const pkgJson = require(`${process.cwd()}/package.json`);

  // Clean only the workspace that is actually being rebuilt, never a cached dependency.
  if (!process.env.DEV_SERVER) {
    await Promise.all(['dist', 'node_modules/.temp'].map(dir => rm(dir, { recursive: true, force: true })));
  }

  // If package has useCustomBuild: true, run its own build script instead
  if (pkgJson.useCustomBuild && pkgJson.scripts?.build) {
    console.log(`Using custom build for ${pkgJson.name}`);
    await execa('yarn', ['build'], { stdio: 'inherit', cwd: process.cwd() });
    return;
  }

  await createTemporaryTSConfigFile();

  const builders = [cjs, esm, cdn, reactNativeBareHybridExtension, reactNativeExpoHybridExtension, emitTypes];
  if (process.env.DEV_SERVER) {
    const controller = new AbortController();
    const stop = () => controller.abort();
    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
    try {
      await Promise.all(builders.map(builder => builder(controller.signal)));
    } finally {
      process.off('SIGINT', stop);
      process.off('SIGTERM', stop);
      stop();
    }
  } else {
    // Limit concurrency in CI to avoid ENOMEM errors.
    const limit = pLimit(isCI ? 2 : 4);
    await Promise.all(builders.map(builder => limit(builder)));
  }
}

runAsyncProcess(main);
