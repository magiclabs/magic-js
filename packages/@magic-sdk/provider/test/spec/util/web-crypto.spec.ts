import { Crypto } from '@peculiar/webcrypto';
import * as storage from '../../../src/util/storage';
import { clearKeys, createJwt, STORE_KEY_PRIVATE_KEY, STORE_KEY_PUBLIC_JWK } from '../../../src/util/web-crypto';
import { TextEncoder } from 'util';

let FAKE_STORE: Record<string, CryptoKey | JsonWebKey | null> = {};

beforeAll(() => {
  jest.spyOn(storage, 'getItem').mockImplementation(async (key: string) => FAKE_STORE[key]);
  jest.spyOn(storage, 'setItem').mockImplementation(async (key: string, value: any) => {
    FAKE_STORE[key] = value;
  });
  jest.spyOn(storage, 'removeItem').mockImplementation(async (key: string) => {
    FAKE_STORE[key] = null;
  });

  Object.assign(global, { TextEncoder });
});

beforeEach(() => {
  Object.defineProperty(window, 'crypto', {
    value: new Crypto(),
    writable: true,
  });
});

afterEach(() => {
  FAKE_STORE = {};
});

test('should return undefined if unsupported', async () => {
  (window as any).crypto = undefined;
  jest.spyOn(global.console, 'info').mockImplementation();
  const jwt = await createJwt();
  expect(jwt).toEqual(undefined);
});

test('should give undefined if missing private key', async () => {
  await createJwt(); // create keys
  FAKE_STORE[STORE_KEY_PRIVATE_KEY] = null;
  const jwt = await createJwt();
  expect(jwt).toEqual(undefined);
});

test('should return jwt if supported', async () => {
  const jwt = await createJwt();
  expect(jwt).toBeTruthy();
  expect(jwt?.split('.')?.length).toEqual(3);
});

test('jwt is unique', async () => {
  const jwtA = await createJwt();
  const jwtB = await createJwt();
  expect(jwtA).not.toEqual(jwtB);
});

test('should store public and private keys after creating JWT', async () => {
  await createJwt();
  expect(FAKE_STORE[STORE_KEY_PUBLIC_JWK]).toBeTruthy();
  expect(FAKE_STORE[STORE_KEY_PRIVATE_KEY]).toBeTruthy();
});

test('when asked should clear keys', async () => {
  const jwk = await createJwt();
  expect(jwk).toBeTruthy();
  expect(FAKE_STORE[STORE_KEY_PUBLIC_JWK]).toBeTruthy();
  expect(FAKE_STORE[STORE_KEY_PRIVATE_KEY]).toBeTruthy();

  clearKeys();

  expect(FAKE_STORE[STORE_KEY_PUBLIC_JWK]).toBeFalsy();
  expect(FAKE_STORE[STORE_KEY_PRIVATE_KEY]).toBeFalsy();
});

async function verifyProof(token: string, curve: string, algorithm: string, hash: string) {
  const [encodedHeader, payload, signature] = token.split('.');
  const header = JSON.parse(Buffer.from(encodedHeader, 'base64url').toString());
  expect(header).toMatchObject({ typ: 'dpop+jwt', alg: algorithm, jwk: { kty: 'EC', crv: curve } });
  expect(header.jwk.d).toBeUndefined();
  expect(Buffer.from(signature, 'base64url')).toHaveLength(curve === 'P-384' ? 96 : 64);
  const key = await window.crypto.subtle.importKey('jwk', header.jwk, { name: 'ECDSA', namedCurve: curve }, false, [
    'verify',
  ]);
  await expect(
    window.crypto.subtle.verify(
      { name: 'ECDSA', hash },
      key,
      Buffer.from(signature, 'base64url'),
      new TextEncoder().encode(`${encodedHeader}.${payload}`),
    ),
  ).resolves.toBe(true);
  return header.jwk;
}

test('new keys produce valid ES384 proofs and remain stable across requests', async () => {
  const first = (await createJwt())!;
  const jwk = await verifyProof(first, 'P-384', 'ES384', 'SHA-384');
  const second = (await createJwt())!;
  expect(await verifyProof(second, 'P-384', 'ES384', 'SHA-384')).toEqual(jwk);
  expect((FAKE_STORE[STORE_KEY_PRIVATE_KEY] as CryptoKey).extractable).toBe(false);
  expect(second).not.toEqual(first);
});

test.each([
  ['P-256', 'ES256', 'SHA-256'],
  ['P-384', 'ES384', 'SHA-384'],
])('reuses a stored %s key with its matching algorithm', async (curve, algorithm, hash) => {
  const pair = await window.crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: curve }, false, ['sign', 'verify']);
  const jwk = await window.crypto.subtle.exportKey('jwk', pair.publicKey);
  FAKE_STORE[STORE_KEY_PRIVATE_KEY] = pair.privateKey;
  FAKE_STORE[STORE_KEY_PUBLIC_JWK] = jwk;

  const token = (await createJwt())!;

  expect(await verifyProof(token, curve, algorithm, hash)).toEqual(jwk);
  expect(FAKE_STORE[STORE_KEY_PRIVATE_KEY]).toBe(pair.privateKey);
});

test('does not sign with an unsupported stored curve or replace the key', async () => {
  const pair = await window.crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-521' }, false, [
    'sign',
    'verify',
  ]);
  FAKE_STORE[STORE_KEY_PRIVATE_KEY] = pair.privateKey;
  FAKE_STORE[STORE_KEY_PUBLIC_JWK] = await window.crypto.subtle.exportKey('jwk', pair.publicKey);

  await expect(createJwt()).rejects.toThrow('Unsupported DPoP key curve');
  expect(FAKE_STORE[STORE_KEY_PRIVATE_KEY]).toBe(pair.privateKey);
});
