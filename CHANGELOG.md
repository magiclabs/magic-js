# Web SDK 33.15.0

- Web SDK DPoP proofs now use ES384 with P-384 keys, with migration from stored P-256 keys. See [#1144](https://github.com/magiclabs/magic-js/pull/1144).
- Stable releases publish the versions committed in the feature PR after production approval. The workflow no longer pushes generated release commits to `master`.
- Canary releases append a prerelease suffix to the committed versions before building, keeping package metadata, dependencies, and embedded SDK versions aligned without an extra semver bump.
- Reconciled versions already published to npm, then prepared the next minor versions. Other public workspaces receive the coordinated version and dependency updates; this release does not add native ES384 signing.

Released package versions:

- `@magic-ext/bitcoin@29.6.0`
- `@magic-ext/cosmos@28.14.0`
- `@magic-ext/evm@1.13.0`
- `@magic-ext/farcaster@5.14.0`
- `@magic-ext/gdkms@16.14.0`
- `@magic-ext/hedera@2.13.0`
- `@magic-ext/oauth2@15.16.0`
- `@magic-ext/passkey@1.9.0`
- `@magic-ext/react-native-bare-oauth@30.15.0`
- `@magic-ext/react-native-expo-oauth@30.15.0`
- `@magic-ext/siwe@3.14.0`
- `@magic-ext/smart-account@1.9.0`
- `@magic-ext/solana@30.14.0`
- `@magic-ext/wallet-kit@0.19.0`
- `@magic-ext/webauthn@27.14.0`
- `@magic-sdk/provider@33.15.0`
- `@magic-sdk/react-native-bare@34.14.0`
- `@magic-sdk/react-native-expo@34.14.0`
- `@magic-sdk/types@27.15.0`
- `magic-sdk@33.15.0`

---

# (Tue Sep 01 2026)

#### 🚀 Enhancement

- `@magic-sdk/types@27.13.0`
  - adds recaptcha unavailable error code [#1127](https://github.com/magiclabs/magic-js/pull/1127) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Aug 26 2026)

#### 🚀 Enhancement

- `@magic-sdk/types@27.12.0`
  - adds login throttled exception type [#1125](https://github.com/magiclabs/magic-js/pull/1125) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Aug 25 2026)

#### 🚀 Enhancement

- `@magic-sdk/types@27.11.0`
  - add invalid recaptcha error code [#1124](https://github.com/magiclabs/magic-js/pull/1124) ([@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- Chore/batch dependabot security [#1113](https://github.com/magiclabs/magic-js/pull/1113) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Aug 12 2026)

#### 🐛 Bug Fix

- `@magic-ext/passkey@1.4.2`, `@magic-sdk/types@27.10.1`
  - fix: declare isPasskeyMfaEnabled in MagicUserMetadata and await passkey MFA enrollment verify [#1110](https://github.com/magiclabs/magic-js/pull/1110) (bo.liu@kraken.com [@bo-magic](https://github.com/bo-magic))
- `@magic-sdk/provider@33.10.2`
  - chore: fix some comments to improve readability [#1092](https://github.com/magiclabs/magic-js/pull/1092) ([@cuoguojida](https://github.com/cuoguojida) [@joshuascan](https://github.com/joshuascan))

#### Authors: 4

- [@bo-magic](https://github.com/bo-magic)
- [@cuoguojida](https://github.com/cuoguojida)
- Bo Liu (bo.liu@kraken.com)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Aug 11 2026)

#### 🐛 Bug Fix

- `@magic-ext/oauth2@15.11.1`, `@magic-ext/passkey@1.4.1`, `@magic-ext/wallet-kit@0.14.1`, `@magic-ext/webauthn@27.9.1`, `@magic-sdk/provider@33.10.1`
  - fix: avoid argument limit in webauthn base64url encoding [#1095](https://github.com/magiclabs/magic-js/pull/1095) ([@samsamtrum](https://github.com/samsamtrum) [@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))
- Kaly Node ([@samsamtrum](https://github.com/samsamtrum))

---

# (Thu Jul 30 2026)

#### 🚀 Enhancement

- `@magic-sdk/types@27.10.0`
  - Remove deprecated packages [#1108](https://github.com/magiclabs/magic-js/pull/1108) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Jul 30 2026)

#### 💥 Breaking Change

- `@magic-ext/bitcoin@29.0.0`
  - btc tee support [#1107](https://github.com/magiclabs/magic-js/pull/1107) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Jul 08 2026)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@34.8.1`, `@magic-sdk/react-native-expo@34.8.1`
  - Remove OIDC packages [#1106](https://github.com/magiclabs/magic-js/pull/1106) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Jul 02 2026)

#### 🚀 Enhancement

- `@magic-ext/oauth2@15.10.0`, `@magic-sdk/types@27.9.0`
  - feat: add passkey mfa to oauth [#1105](https://github.com/magiclabs/magic-js/pull/1105) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Thu Jul 02 2026)

#### 🚀 Enhancement

- `@magic-ext/passkey@1.2.0`, `@magic-sdk/provider@33.8.0`, `@magic-sdk/types@27.8.0`
  - feat: implement-passkey-as-a-factor [#1104](https://github.com/magiclabs/magic-js/pull/1104) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Mon Jun 29 2026)

#### 🚀 Enhancement

- `@magic-ext/passkey@1.1.0`
  - feat: implement adding passkey to existing users [#1096](https://github.com/magiclabs/magic-js/pull/1096) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🐛 Bug Fix

- fix(ci): patch @auto-it/core to disable node-fetch keep-alive reuse [#1103](https://github.com/magiclabs/magic-js/pull/1103) ([@joshuascan](https://github.com/joshuascan))
- another diagnostic [#1102](https://github.com/magiclabs/magic-js/pull/1102) ([@joshuascan](https://github.com/joshuascan))
- updates diagnostic [#1101](https://github.com/magiclabs/magic-js/pull/1101) ([@joshuascan](https://github.com/joshuascan))
- updates diagnostic [#1100](https://github.com/magiclabs/magic-js/pull/1100) ([@joshuascan](https://github.com/joshuascan))
- adds diag file [#1099](https://github.com/magiclabs/magic-js/pull/1099) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri May 15 2026)

#### 🚀 Enhancement

- `@magic-ext/oauth2@15.8.0`
  - Google one tap support [#1089](https://github.com/magiclabs/magic-js/pull/1089) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu May 07 2026)

#### 🐛 Bug Fix

- `@magic-ext/passkey@1.0.1`, `@magic-sdk/types@27.7.1`
  - feat: add type for passkey metadata [#1087](https://github.com/magiclabs/magic-js/pull/1087) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Tue May 05 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.11.0`
  - Sherzodbakhodirov/emb 506 implement passkey support in wallet kit [#1086](https://github.com/magiclabs/magic-js/pull/1086) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Apr 29 2026)

#### 💥 Breaking Change

- `@magic-ext/passkey@1.0.0`
  - feat: duplicate webauthn package as new passkey package [#1085](https://github.com/magiclabs/magic-js/pull/1085) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Apr 28 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.10.0`
  - migrate wallet kit to tailwind + steam login support [#1078](https://github.com/magiclabs/magic-js/pull/1078) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Apr 24 2026)

#### 🚀 Enhancement

- `@magic-ext/webauthn@27.6.0`, `@magic-sdk/types@27.7.0`
  - feat: integrate new passkey implementation [#1083](https://github.com/magiclabs/magic-js/pull/1083) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Thu Apr 23 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.6.4`, `@magic-sdk/types@27.6.3`
  - add missing error code to types [#1084](https://github.com/magiclabs/magic-js/pull/1084) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Apr 22 2026)

#### 🚀 Enhancement

- `@magic-ext/oauth2@15.6.0`
  - adds support for steam login [#1079](https://github.com/magiclabs/magic-js/pull/1079) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Apr 14 2026)

#### 🚀 Enhancement

- `@magic-sdk/react-native-bare@34.5.0`, `@magic-sdk/react-native-expo@34.5.0`
  - feat: implement mechanism to open new window via events [#1060](https://github.com/magiclabs/magic-js/pull/1060) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Thu Apr 09 2026)

#### 🐛 Bug Fix

- `@magic-ext/siwe@3.5.4`
  - Migrate to @signinwithethereum/siwe [#1074](https://github.com/magiclabs/magic-js/pull/1074) ([@caveman-eth](https://github.com/caveman-eth))

#### Authors: 1

- caveman.eth ([@caveman-eth](https://github.com/caveman-eth))

---

# (Thu Apr 09 2026)

#### 🐛 Bug Fix

- `@magic-sdk/types@27.6.2`
  - feat: add mobile url message type [#1061](https://github.com/magiclabs/magic-js/pull/1061) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Wed Apr 01 2026)

#### 🐛 Bug Fix

- `@magic-ext/wallet-kit@0.8.3`
  - Fix Wallet Kit Farcaster QR code disappearing [#1069](https://github.com/magiclabs/magic-js/pull/1069) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Mar 25 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.6.2`, `@magic-sdk/types@27.6.1`
  - Remove wallet type from user metadata [#1062](https://github.com/magiclabs/magic-js/pull/1062) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Mar 18 2026)

#### 💥 Breaking Change

- `@magic-ext/smart-account@1.0.0`
  - adds smart account extension [#1032](https://github.com/magiclabs/magic-js/pull/1032) ([@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- Removal of deepsource adding in gitleaks. [#1051](https://github.com/magiclabs/magic-js/pull/1051) ([@noahyoshida](https://github.com/noahyoshida))

#### Authors: 2

- [@noahyoshida](https://github.com/noahyoshida)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Mon Mar 09 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.6.1`
  - adds additional prefixes to passthrough logic [#1052](https://github.com/magiclabs/magic-js/pull/1052) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Mon Mar 09 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.8.0`, `@magic-sdk/provider@33.6.0`, `@magic-sdk/types@27.6.0`
  - Sherzodbakhodirov/emb 253 implement sms for wallet kit [#1047](https://github.com/magiclabs/magic-js/pull/1047) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🐛 Bug Fix

- deprecate send_gaslessTransaction [#1025](https://github.com/magiclabs/magic-js/pull/1025) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Feb 27 2026)

#### 🐛 Bug Fix

- `@magic-ext/oauth2@15.4.1`
  - adds pkce to localStorage [#1046](https://github.com/magiclabs/magic-js/pull/1046) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Feb 27 2026)

#### 🚀 Enhancement

- `@magic-ext/oauth2@15.4.0`, `@magic-ext/wallet-kit@0.7.0`, `@magic-sdk/types@27.5.0`
  - feat: add mfa events to oauth flows [#1035](https://github.com/magiclabs/magic-js/pull/1035) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🔩 Dependency Updates

- Bump rollup from 4.56.0 to 4.59.0 [#1045](https://github.com/magiclabs/magic-js/pull/1045) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump hono from 4.12.0 to 4.12.2 [#1043](https://github.com/magiclabs/magic-js/pull/1043) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Thu Feb 26 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.6.0`
  - adds account changed handler [#1044](https://github.com/magiclabs/magic-js/pull/1044) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Feb 24 2026)

#### 🐛 Bug Fix

- `@magic-ext/oauth2@15.3.2`, `@magic-ext/react-native-bare-oauth@30.3.2`, `@magic-ext/react-native-expo-oauth@30.3.2`
  - Add PKCE support [#1040](https://github.com/magiclabs/magic-js/pull/1040) ([@Ethella](https://github.com/Ethella))

#### 🔩 Dependency Updates

- Bump bn.js from 5.2.1 to 5.2.3 [#1041](https://github.com/magiclabs/magic-js/pull/1041) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump hono from 4.11.1 to 4.12.0 [#1039](https://github.com/magiclabs/magic-js/pull/1039) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Feb 20 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.5.0`
  - adds account switching for external wallets [#1038](https://github.com/magiclabs/magic-js/pull/1038) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Feb 18 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.4.1`
  - sanitize third party wallet updates [#1036](https://github.com/magiclabs/magic-js/pull/1036) ([@joshuascan](https://github.com/joshuascan))
  - Remove refresh token when user is logged out [#1033](https://github.com/magiclabs/magic-js/pull/1033) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Feb 10 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.4.0`
  - adds farcaster to wallet kit [#1031](https://github.com/magiclabs/magic-js/pull/1031) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Feb 06 2026)

#### 🚀 Enhancement

- `@magic-sdk/provider@33.4.0`, `@magic-sdk/types@27.4.0`
  - adds send 7702 transaction [#1030](https://github.com/magiclabs/magic-js/pull/1030) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Feb 05 2026)

#### 🐛 Bug Fix

- `@magic-ext/wallet-kit@0.2.3`
  - fix dark mode icons for oauth pending view [#1029](https://github.com/magiclabs/magic-js/pull/1029) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Feb 05 2026)

#### 🐛 Bug Fix

- update frontend token [#1027](https://github.com/magiclabs/magic-js/pull/1027) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/wallet-kit@0.2.2`
  - Fix styling issues for widget [#1028](https://github.com/magiclabs/magic-js/pull/1028) ([@joshuascan](https://github.com/joshuascan))
- `@magic-ext/react-native-bare-oauth@30.2.1`, `@magic-ext/react-native-expo-oauth@30.2.1`, `@magic-ext/solana@30.2.2`, `@magic-sdk/react-native-bare@34.1.1`, `@magic-sdk/react-native-expo@34.1.1`
  - Optimize dependencies [#1026](https://github.com/magiclabs/magic-js/pull/1026) ([@Ethella](https://github.com/Ethella))
- `@magic-sdk/provider@33.3.2`, `@magic-sdk/types@27.3.1`
  - deprecate send_gaslessTransaction ([@Ethella](https://github.com/Ethella))

#### ⚠️ Pushed to `master`

- `@magic-ext/algorand@28.2.2`, `@magic-ext/aptos@16.2.2`, `@magic-ext/avalanche@28.2.2`, `@magic-ext/bitcoin@28.2.2`, `@magic-ext/conflux@26.2.2`, `@magic-ext/cosmos@28.2.2`, `@magic-ext/ed25519@24.2.2`, `@magic-ext/evm@1.1.2`, `@magic-ext/farcaster@5.2.2`, `@magic-ext/flow@28.2.2`, `@magic-ext/gdkms@16.2.2`, `@magic-ext/harmony@28.2.2`, `@magic-ext/hedera@2.1.2`, `@magic-ext/icon@28.2.2`, `@magic-ext/kadena@5.2.2`, `@magic-ext/near@28.2.2`, `@magic-ext/oauth2@15.2.2`, `@magic-ext/oidc@16.2.2`, `@magic-ext/polkadot@28.2.2`, `@magic-ext/react-native-bare-oauth@30.2.1`, `@magic-ext/react-native-expo-oauth@30.2.1`, `@magic-ext/siwe@3.2.2`, `@magic-ext/solana@30.2.2`, `@magic-ext/sui@5.2.2`, `@magic-ext/taquito@25.2.2`, `@magic-ext/terra@25.2.2`, `@magic-ext/tezos@28.2.2`, `@magic-ext/wallet-kit@0.2.2`, `@magic-ext/webauthn@27.2.2`, `@magic-ext/zilliqa@28.2.2`, `@magic-sdk/provider@33.3.2`, `@magic-sdk/types@27.3.1`, `magic-sdk@33.3.2`
  - Merge branch 'master' of github.com:magiclabs/magic-js ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Feb 03 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.3.1`
  - fix name for request override [#1024](https://github.com/magiclabs/magic-js/pull/1024) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Feb 03 2026)

#### 🚀 Enhancement

- `@magic-ext/wallet-kit@0.2.0`
  - rename widget package [#1022](https://github.com/magiclabs/magic-js/pull/1022) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Sat Jan 31 2026)

#### 🐛 Bug Fix

- `@magic-ext/magic-widget@0.2.1`
  - fix magic widget css reset [#1021](https://github.com/magiclabs/magic-js/pull/1021) ([@joshuascan](https://github.com/joshuascan))

#### 🔩 Dependency Updates

- Bump eslint from 9.24.0 to 9.26.0 [#1016](https://github.com/magiclabs/magic-js/pull/1016) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Jan 29 2026)

#### 🚀 Enhancement

- `@magic-ext/magic-widget@0.2.0`
  - rename prettierrc [#1017](https://github.com/magiclabs/magic-js/pull/1017) ([@joshuascan](https://github.com/joshuascan))
- `@magic-ext/algorand@28.2.0`, `@magic-ext/aptos@16.2.0`, `@magic-ext/avalanche@28.2.0`, `@magic-ext/bitcoin@28.2.0`, `@magic-ext/conflux@26.2.0`, `@magic-ext/cosmos@28.2.0`, `@magic-ext/ed25519@24.2.0`, `@magic-ext/evm@1.1.0`, `@magic-ext/farcaster@5.2.0`, `@magic-ext/flow@28.2.0`, `@magic-ext/gdkms@16.2.0`, `@magic-ext/harmony@28.2.0`, `@magic-ext/hedera@2.1.0`, `@magic-ext/icon@28.2.0`, `@magic-ext/kadena@5.2.0`, `@magic-ext/magic-widget@0.2.0`, `@magic-ext/near@28.2.0`, `@magic-ext/oauth2@15.2.0`, `@magic-ext/oidc@16.2.0`, `@magic-ext/polkadot@28.2.0`, `@magic-ext/react-native-bare-oauth@30.2.0`, `@magic-ext/react-native-expo-oauth@30.2.0`, `@magic-ext/siwe@3.2.0`, `@magic-ext/solana@30.2.0`, `@magic-ext/sui@5.2.0`, `@magic-ext/taquito@25.2.0`, `@magic-ext/terra@25.2.0`, `@magic-ext/tezos@28.2.0`, `@magic-ext/webauthn@27.2.0`, `@magic-ext/zilliqa@28.2.0`, `@magic-sdk/provider@33.3.0`, `@magic-sdk/types@27.3.0`, `magic-sdk@33.3.0`
  - feat: Magic Widget extension [#979](https://github.com/magiclabs/magic-js/pull/979) ([@joshuascan](https://github.com/joshuascan) [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Jan 29 2026)

#### 🚀 Enhancement

- Bump axios from 1.6.7 to 1.13.2 [#1010](https://github.com/magiclabs/magic-js/pull/1010) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump h3 from 1.11.1 to 1.15.5 [#1002](https://github.com/magiclabs/magic-js/pull/1002) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- `@magic-sdk/provider@33.2.0`, `@magic-sdk/react-native-bare@34.1.0`
  - feat: implement keychain for rt [#964](https://github.com/magiclabs/magic-js/pull/964) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@Ethella](https://github.com/Ethella))

#### 🐛 Bug Fix

- Keep resolving dependent bot [#1015](https://github.com/magiclabs/magic-js/pull/1015) ([@Ethella](https://github.com/Ethella))
- Bump form-data from 4.0.0 to 4.0.5 [#1011](https://github.com/magiclabs/magic-js/pull/1011) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- remove stderr [#996](https://github.com/magiclabs/magic-js/pull/996) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/web3modal-ethers5@5.1.0`
  - downgrade node 22 [#1012](https://github.com/magiclabs/magic-js/pull/1012) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/aptos@16.1.0`, `@magic-sdk/react-native-expo@34.1.0`
  - bump versions [#985](https://github.com/magiclabs/magic-js/pull/985) ([@Ethella](https://github.com/Ethella) [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### ⚠️ Pushed to `master`

- `@magic-ext/algorand@28.1.0`, `@magic-ext/aptos@16.1.0`, `@magic-ext/avalanche@28.1.0`, `@magic-ext/bitcoin@28.1.0`, `@magic-ext/conflux@26.1.0`, `@magic-ext/cosmos@28.1.0`, `@magic-ext/ed25519@24.1.0`, `@magic-ext/farcaster@5.1.0`, `@magic-ext/flow@28.1.0`, `@magic-ext/gdkms@16.1.0`, `@magic-ext/harmony@28.1.0`, `@magic-ext/icon@28.1.0`, `@magic-ext/kadena@5.1.0`, `@magic-ext/near@28.1.0`, `@magic-ext/oauth2@15.1.0`, `@magic-ext/oidc@16.1.0`, `@magic-ext/polkadot@28.1.0`, `@magic-ext/react-native-bare-oauth@30.1.0`, `@magic-ext/react-native-expo-oauth@30.1.0`, `@magic-ext/siwe@3.1.0`, `@magic-ext/solana@30.1.0`, `@magic-ext/sui@5.1.0`, `@magic-ext/taquito@25.1.0`, `@magic-ext/terra@25.1.0`, `@magic-ext/tezos@28.1.0`, `@magic-ext/web3modal-ethers5@5.1.0`, `@magic-ext/webauthn@27.1.0`, `@magic-ext/zilliqa@28.1.0`, `@magic-sdk/provider@33.2.0`, `@magic-sdk/react-native-bare@34.1.0`, `@magic-sdk/react-native-expo@34.1.0`, `@magic-sdk/types@27.2.0`, `magic-sdk@33.2.0`
  - Merge branch 'master' of github.com:magiclabs/magic-js ([@Ethella](https://github.com/Ethella))

#### 🔩 Dependency Updates

- Bump @solana/web3.js from 1.87.2 to 1.87.7 [#1013](https://github.com/magiclabs/magic-js/pull/1013) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump undici from 6.21.2 to 6.23.0 [#1000](https://github.com/magiclabs/magic-js/pull/1000) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump lodash from 4.17.21 to 4.17.23 [#1006](https://github.com/magiclabs/magic-js/pull/1006) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Jan 20 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.1.1`
  - fix types version [#1004](https://github.com/magiclabs/magic-js/pull/1004) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Sat Jan 17 2026)

#### 🚀 Enhancement

- `@magic-sdk/provider@33.1.0`, `@magic-sdk/types@27.1.0`, `magic-sdk@33.1.0`
  - 7702 authorization api [#991](https://github.com/magiclabs/magic-js/pull/991) ([@Ethella](https://github.com/Ethella) [@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Jan 16 2026)

#### 🐛 Bug Fix

- `@magic-sdk/provider@33.0.1`, `@magic-sdk/types@27.0.1`
  - fix type for user metadata [#1003](https://github.com/magiclabs/magic-js/pull/1003) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Jan 13 2026)

#### 💥 Breaking Change

- `@magic-ext/siwe@3.0.0`
  - Add siwe extension [#951](https://github.com/magiclabs/magic-js/pull/951) ([@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- remove stderr [#996](https://github.com/magiclabs/magic-js/pull/996) ([@Ethella](https://github.com/Ethella))
- docs(README): remove duplicate row [#953](https://github.com/magiclabs/magic-js/pull/953) ([@operagxsasha](https://github.com/operagxsasha) [@Ethella](https://github.com/Ethella))
- replace -vv with -v [#978](https://github.com/magiclabs/magic-js/pull/978) ([@Ethella](https://github.com/Ethella))
- fixing script [#977](https://github.com/magiclabs/magic-js/pull/977) ([@Ethella](https://github.com/Ethella))
- add more debugging [#976](https://github.com/magiclabs/magic-js/pull/976) ([@Ethella](https://github.com/Ethella))
- reduce checkout depth [#975](https://github.com/magiclabs/magic-js/pull/975) ([@Ethella](https://github.com/Ethella))
- Fix id collision [#974](https://github.com/magiclabs/magic-js/pull/974) ([@Ethella](https://github.com/Ethella))
- remove canary workflow in merge queue check [#973](https://github.com/magiclabs/magic-js/pull/973) ([@Ethella](https://github.com/Ethella))
- Fix id collision [#972](https://github.com/magiclabs/magic-js/pull/972) ([@Ethella](https://github.com/Ethella))
- Bump node-forge from 1.3.1 to 1.3.2 [#965](https://github.com/magiclabs/magic-js/pull/965) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- `@magic-ext/algorand@28.0.0`, `@magic-ext/aptos@16.0.0`, `@magic-ext/avalanche@28.0.0`, `@magic-ext/bitcoin@28.0.0`, `@magic-ext/conflux@26.0.0`, `@magic-ext/cosmos@28.0.0`, `@magic-ext/ed25519@24.0.0`, `@magic-ext/farcaster@5.0.0`, `@magic-ext/flow@28.0.0`, `@magic-ext/gdkms@16.0.0`, `@magic-ext/harmony@28.0.0`, `@magic-ext/icon@28.0.0`, `@magic-ext/kadena@5.0.0`, `@magic-ext/near@28.0.0`, `@magic-ext/oauth2@15.0.0`, `@magic-ext/oidc@16.0.0`, `@magic-ext/polkadot@28.0.0`, `@magic-ext/react-native-bare-oauth@30.0.0`, `@magic-ext/react-native-expo-oauth@30.0.0`, `@magic-ext/siwe@3.0.0`, `@magic-ext/solana@30.0.0`, `@magic-ext/sui@5.0.0`, `@magic-ext/taquito@25.0.0`, `@magic-ext/terra@25.0.0`, `@magic-ext/tezos@28.0.0`, `@magic-ext/web3modal-ethers5@5.0.0`, `@magic-ext/webauthn@27.0.0`, `@magic-ext/zilliqa@28.0.0`, `@magic-sdk/provider@33.0.0`, `@magic-sdk/react-native-bare@34.0.0`, `@magic-sdk/react-native-expo@34.0.0`, `@magic-sdk/types@27.0.0`, `magic-sdk@33.0.0`
  - heal Auto package versioning [#997](https://github.com/magiclabs/magic-js/pull/997) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/zilliqa@28.0.0`
  - Jerry/emb 145 fix GitHub quota exceeded in magic js [#994](https://github.com/magiclabs/magic-js/pull/994) ([@Ethella](https://github.com/Ethella))
- `@magic-sdk/types@27.0.0`
  - adds max attempts event [#992](https://github.com/magiclabs/magic-js/pull/992) ([@joshuascan](https://github.com/joshuascan))
- `@magic-sdk/provider@33.0.0`
  - docs: fix typos [#963](https://github.com/magiclabs/magic-js/pull/963) ([@ANtutov](https://github.com/ANtutov) [@Ethella](https://github.com/Ethella))
  - Fix typos in AuthModule and web-crypto utility [#942](https://github.com/magiclabs/magic-js/pull/942) ([@sashass1315](https://github.com/sashass1315) [@Ethella](https://github.com/Ethella))
  - create a random number generator for RN [#971](https://github.com/magiclabs/magic-js/pull/971) ([@Ethella](https://github.com/Ethella))
  - Make `RPCProviderModule` compatible with `viem` `EIP1193Provider` [#931](https://github.com/magiclabs/magic-js/pull/931) ([@johanneskares](https://github.com/johanneskares) [@Ethella](https://github.com/Ethella))
- `magic-sdk@33.0.0`
  - docs: fixes broken paths to files [#959](https://github.com/magiclabs/magic-js/pull/959) ([@andrewshab3](https://github.com/andrewshab3) [@Ethella](https://github.com/Ethella))
- `@magic-ext/react-native-expo-oauth@30.0.0`
  - chore: fix broken links [#957](https://github.com/magiclabs/magic-js/pull/957) ([@Bashmunta](https://github.com/Bashmunta))
- `@magic-ext/siwe@3.0.0`
  - updates siwe readme [#962](https://github.com/magiclabs/magic-js/pull/962) ([@joshuascan](https://github.com/joshuascan))
  - manual version bump [#961](https://github.com/magiclabs/magic-js/pull/961) ([@joshuascan](https://github.com/joshuascan))
  - Update SIWE extension version [#960](https://github.com/magiclabs/magic-js/pull/960) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 9

- [@ANtutov](https://github.com/ANtutov)
- [@Bashmunta](https://github.com/Bashmunta)
- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@operagxsasha](https://github.com/operagxsasha)
- [@sashass1315](https://github.com/sashass1315)
- andrewshab ([@andrewshab3](https://github.com/andrewshab3))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Johannes Kares ([@johanneskares](https://github.com/johanneskares))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Nov 13 2025)

#### 💥 Breaking Change

- `@magic-ext/siwe@2.0.0`
  - Add siwe extension [#951](https://github.com/magiclabs/magic-js/pull/951) ([@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- `@magic-ext/siwe@2.0.0`
  - Update SIWE extension version [#960](https://github.com/magiclabs/magic-js/pull/960) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Mon Nov 10 2025)

#### 🚀 Enhancement

- `@magic-sdk/types@25.2.0`
  - feat: add custom logo types to loginWithEmailOtp [#955](https://github.com/magiclabs/magic-js/pull/955) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Thu Oct 30 2025)

#### 🚀 Enhancement

- `@magic-ext/oauth2@13.1.0`, `@magic-sdk/types@25.1.0`
  - feat: implement event listener for oauth popup [#952](https://github.com/magiclabs/magic-js/pull/952) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@Ethella](https://github.com/Ethella))

#### 🐛 Bug Fix

- `@magic-sdk/types@25.1.0`
  - chore: fix typos [#945](https://github.com/magiclabs/magic-js/pull/945) ([@Galoretka](https://github.com/Galoretka))
- `@magic-sdk/provider@31.1.0`
  - chore: fix some comments [#948](https://github.com/magiclabs/magic-js/pull/948) ([@letreturn](https://github.com/letreturn))

#### Authors: 4

- [@Galoretka](https://github.com/Galoretka)
- [@letreturn](https://github.com/letreturn)
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Oct 03 2025)

#### 💥 Breaking Change

- `@magic-ext/algorand@26.0.0`, `@magic-ext/aptos@14.0.0`, `@magic-ext/avalanche@26.0.0`, `@magic-ext/bitcoin@26.0.0`, `@magic-ext/conflux@24.0.0`, `@magic-ext/cosmos@26.0.0`, `@magic-ext/ed25519@22.0.0`, `@magic-ext/evm@1.0.0`, `@magic-ext/farcaster@3.0.0`, `@magic-ext/flow@26.0.0`, `@magic-ext/gdkms@14.0.0`, `@magic-ext/harmony@26.0.0`, `@magic-ext/hedera@2.0.0`, `@magic-ext/icon@26.0.0`, `@magic-ext/kadena@3.0.0`, `@magic-ext/near@26.0.0`, `@magic-ext/oauth2@13.0.0`, `@magic-ext/oidc@14.0.0`, `@magic-ext/polkadot@26.0.0`, `@magic-ext/solana@28.0.0`, `@magic-ext/sui@3.0.0`, `@magic-ext/taquito@23.0.0`, `@magic-ext/terra@23.0.0`, `@magic-ext/tezos@26.0.0`, `@magic-ext/web3modal-ethers5@3.0.0`, `@magic-ext/webauthn@25.0.0`, `@magic-ext/zilliqa@26.0.0`, `@magic-sdk/provider@31.0.0`, `@magic-sdk/react-native-bare@32.0.0`, `@magic-sdk/react-native-expo@32.0.0`, `magic-sdk@31.0.0`
  - EVM Extension and new extension methods [#915](https://github.com/magiclabs/magic-js/pull/915) ([@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- `@magic-ext/oauth2@13.0.0`
  - remove oauth package from mono-repo [#940](https://github.com/magiclabs/magic-js/pull/940) ([@Ethella](https://github.com/Ethella))

#### ⚠️ Pushed to `master`

- update yarn.lock ([@Ethella](https://github.com/Ethella))
- `@magic-ext/react-native-bare-oauth@28.0.0`, `@magic-ext/react-native-expo-oauth@28.0.0`, `@magic-sdk/react-native-bare@32.0.0`, `@magic-sdk/react-native-expo@32.0.0`
  - Merge remote-tracking branch 'origin/master' ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Sep 19 2025)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@31.0.1`, `@magic-sdk/react-native-expo@31.0.1`
  - Fix postMessage function signature [#943](https://github.com/magiclabs/magic-js/pull/943) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Sep 03 2025)

#### 💥 Breaking Change

- `@magic-ext/react-native-bare-oauth@27.0.0`, `@magic-ext/react-native-expo-oauth@27.0.0`, `@magic-sdk/react-native-bare@31.0.0`, `@magic-sdk/react-native-expo@31.0.0`
  - Devin/1744245477 implement login with popup v2 [#879](https://github.com/magiclabs/magic-js/pull/879) ([@devin-ai-integration[bot]](https://github.com/devin-ai-integration[bot]) [@Ethella](https://github.com/Ethella) [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🐛 Bug Fix

- Bump sha.js from 2.4.11 to 2.4.12 [#939](https://github.com/magiclabs/magic-js/pull/939) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- `@magic-sdk/react-native-bare@31.0.0`, `@magic-sdk/react-native-expo@31.0.0`
  - docs: fix broken link [#936](https://github.com/magiclabs/magic-js/pull/936) ([@SADfronov](https://github.com/SADfronov))
- `@magic-sdk/pnp@24.0.0`, `@magic-sdk/provider@30.0.0`
  - docs: fix typos in comments [#929](https://github.com/magiclabs/magic-js/pull/929) ([@Snezhkko](https://github.com/Snezhkko))
- `@magic-sdk/types@25.0.0`
  - docs(types): fix typos in auth-types comments [#932](https://github.com/magiclabs/magic-js/pull/932) ([@phrwlk](https://github.com/phrwlk))
- `@magic-ext/oauth@24.0.0`
  - fix(docs): update broken OAuth documentation link [#935](https://github.com/magiclabs/magic-js/pull/935) ([@radik878](https://github.com/radik878))
- `@magic-ext/webauthn@24.0.0`, `magic-sdk@30.0.0`
  - docs: fix typos and improve comments across packages [#937](https://github.com/magiclabs/magic-js/pull/937) ([@Forostovec](https://github.com/Forostovec))
- `@magic-sdk/provider@30.0.0`, `@magic-sdk/types@25.0.0`
  - Core package revisions [#938](https://github.com/magiclabs/magic-js/pull/938) ([@joshuascan](https://github.com/joshuascan))
- `@magic-sdk/pnp@24.0.0`
  - docs: update Magic Login Form documentation link [#923](https://github.com/magiclabs/magic-js/pull/923) ([@Fibonacci747](https://github.com/Fibonacci747))
- `@magic-sdk/provider@30.0.0`
  - fix typo in test descriptions [#918](https://github.com/magiclabs/magic-js/pull/918) ([@anim001k](https://github.com/anim001k))
  - chore: remove redundant word in comment [#919](https://github.com/magiclabs/magic-js/pull/919) ([@queryfast](https://github.com/queryfast))
- `@magic-sdk/react-native-bare@31.0.0`
  - fix: broken link in README.md [#916](https://github.com/magiclabs/magic-js/pull/916) ([@GarmashAlex](https://github.com/GarmashAlex))

#### Authors: 14

- [@anim001k](https://github.com/anim001k)
- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@devin-ai-integration[bot]](https://github.com/devin-ai-integration[bot])
- [@Fibonacci747](https://github.com/Fibonacci747)
- [@Forostovec](https://github.com/Forostovec)
- [@GarmashAlex](https://github.com/GarmashAlex)
- [@phrwlk](https://github.com/phrwlk)
- [@queryfast](https://github.com/queryfast)
- [@radik878](https://github.com/radik878)
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- [@Snezhkko](https://github.com/Snezhkko)
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))
- SERHII BUHAI ([@SADfronov](https://github.com/SADfronov))

---

# (Fri Aug 15 2025)

#### 🚀 Enhancement

- `@magic-ext/oauth2@11.5.0`
  - feat: add provider config to oauth types [#925](https://github.com/magiclabs/magic-js/pull/925) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Thu Aug 14 2025)

#### 🐛 Bug Fix

- `@magic-ext/harmony@24.4.3`
  - removes chainType from harmony config [#927](https://github.com/magiclabs/magic-js/pull/927) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Aug 12 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.4.2`
  - add window check [#924](https://github.com/magiclabs/magic-js/pull/924) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Aug 01 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.4.1`
  - remove instance of Extension check [#914](https://github.com/magiclabs/magic-js/pull/914) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/aptos@12.4.1`
  - chore: fix typos in function name [#910](https://github.com/magiclabs/magic-js/pull/910) ([@VolodymyrBg](https://github.com/VolodymyrBg))
- `magic-sdk@29.4.1`
  - fix: correct @magic-ext packages link in magic-sdk README [#911](https://github.com/magiclabs/magic-js/pull/911) ([@MozirDmitriy](https://github.com/MozirDmitriy))

#### Authors: 3

- [@MozirDmitriy](https://github.com/MozirDmitriy)
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- VolodymyrBg ([@VolodymyrBg](https://github.com/VolodymyrBg))

---

# (Thu Jul 24 2025)

#### 🚀 Enhancement

- `@magic-sdk/provider@29.4.0`, `@magic-sdk/types@24.21.0`
  - adds skip did token to query params [#909](https://github.com/magiclabs/magic-js/pull/909) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Jul 24 2025)

#### 🚀 Enhancement

- `@magic-ext/algorand@24.3.0`, `@magic-sdk/provider@29.3.0`
  - add skipDIDToken [#898](https://github.com/magiclabs/magic-js/pull/898) ([@Ethella](https://github.com/Ethella) [@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.3.0`, `@magic-sdk/react-native-expo@30.3.0`
  - minor text cleanup [#908](https://github.com/magiclabs/magic-js/pull/908) ([@eeemmmmmm](https://github.com/eeemmmmmm))

#### Authors: 3

- emmmm ([@eeemmmmmm](https://github.com/eeemmmmmm))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Jul 18 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.2.1`
  - chore: fix some minor issues in the comments [#902](https://github.com/magiclabs/magic-js/pull/902) ([@gopherorg](https://github.com/gopherorg) [@Ethella](https://github.com/Ethella))
- `@magic-sdk/provider@29.2.1`, `@magic-sdk/react-native-bare@30.2.1`, `@magic-sdk/react-native-expo@30.2.1`
  - chore: fix minor issue in the comment [#903](https://github.com/magiclabs/magic-js/pull/903) ([@bytesingsong](https://github.com/bytesingsong))
- `magic-sdk@29.2.1`
  - revert overlay control to none [#907](https://github.com/magiclabs/magic-js/pull/907) ([@Ethella](https://github.com/Ethella))

#### Authors: 3

- [@bytesingsong](https://github.com/bytesingsong)
- [@gopherorg](https://github.com/gopherorg)
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Jul 15 2025)

#### 🚀 Enhancement

- `@magic-sdk/types@24.20.0`
  - feat: implement factors updated event [#904](https://github.com/magiclabs/magic-js/pull/904) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🐛 Bug Fix

- `@magic-sdk/pnp@23.2.0`, `@magic-sdk/react-native-bare@30.2.0`
  - Fix Typos in Documentation and Comments [#899](https://github.com/magiclabs/magic-js/pull/899) ([@zeevick10](https://github.com/zeevick10))
- `@magic-sdk/provider@29.2.0`, `@magic-sdk/types@24.20.0`
  - chore: fix some typos in comment [#901](https://github.com/magiclabs/magic-js/pull/901) ([@xiaoxiangirl](https://github.com/xiaoxiangirl))
- `@magic-ext/aptos@12.2.0`
  - fix: typos [#896](https://github.com/magiclabs/magic-js/pull/896) ([@DeVikingMark](https://github.com/DeVikingMark))
  - fix: typos in function name [#892](https://github.com/magiclabs/magic-js/pull/892) ([@crStiv](https://github.com/crStiv))
- `@magic-ext/taquito@21.2.0`
  - fix: correct import path for MagicSigner [#890](https://github.com/magiclabs/magic-js/pull/890) ([@Himess](https://github.com/Himess))

#### Authors: 6

- [@crStiv](https://github.com/crStiv)
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- FT ([@zeevick10](https://github.com/zeevick10))
- Himess ([@Himess](https://github.com/Himess))
- Ragnar ([@DeVikingMark](https://github.com/DeVikingMark))
- 曹家巧 ([@xiaoxiangirl](https://github.com/xiaoxiangirl))

---

# (Tue May 27 2025)

#### 🚀 Enhancement

- `@magic-sdk/provider@29.1.0`, `@magic-sdk/types@24.19.0`
  - add firstLoginAt [#895](https://github.com/magiclabs/magic-js/pull/895) ([@Ethella](https://github.com/Ethella))
- `@magic-sdk/types@24.19.0`
  - feat: add login throttled event to email otp [#889](https://github.com/magiclabs/magic-js/pull/889) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🐛 Bug Fix

- Update .gitignore [#884](https://github.com/magiclabs/magic-js/pull/884) ([@shystrui1199](https://github.com/shystrui1199) [@Ethella](https://github.com/Ethella))
- Bump base-x from 3.0.9 to 3.0.11 [#888](https://github.com/magiclabs/magic-js/pull/888) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- John Water ([@shystrui1199](https://github.com/shystrui1199))

---

# (Tue Apr 29 2025)

#### 🐛 Bug Fix

- Update README.md [#883](https://github.com/magiclabs/magic-js/pull/883) ([@romashka-btc](https://github.com/romashka-btc) [@Ethella](https://github.com/Ethella))
- Update esbuild to 0.25.2 and optimize SDK size [#874](https://github.com/magiclabs/magic-js/pull/874) ([@devin-ai-integration[bot]](https://github.com/devin-ai-integration[bot]) [@Ethella](https://github.com/Ethella))
- `@magic-sdk/provider@29.0.6`, `@magic-sdk/types@24.18.2`
  - feat: handle dpop error [#886](https://github.com/magiclabs/magic-js/pull/886) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@Ethella](https://github.com/Ethella))
- `@magic-sdk/provider@29.0.6`
  - bump target to es 2022 [#885](https://github.com/magiclabs/magic-js/pull/885) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/algorand@24.0.6`, `@magic-ext/aptos@12.0.6`, `@magic-ext/avalanche@24.0.6`, `@magic-ext/bitcoin@24.0.6`, `@magic-ext/conflux@22.0.6`, `@magic-ext/cosmos@24.0.6`, `@magic-ext/ed25519@20.0.6`, `@magic-ext/farcaster@1.0.6`, `@magic-ext/flow@24.0.6`, `@magic-ext/gdkms@12.0.6`, `@magic-ext/harmony@24.0.6`, `@magic-ext/hedera@1.0.5`, `@magic-ext/icon@24.0.6`, `@magic-ext/kadena@1.0.6`, `@magic-ext/near@24.0.6`, `@magic-ext/oauth@23.0.7`, `@magic-ext/oauth2@11.0.6`, `@magic-ext/oidc@12.0.6`, `@magic-ext/polkadot@24.0.6`, `@magic-ext/react-native-bare-oauth@26.0.8`, `@magic-ext/react-native-expo-oauth@26.0.7`, `@magic-ext/solana@26.0.6`, `@magic-ext/sui@1.0.6`, `@magic-ext/taquito@21.0.6`, `@magic-ext/terra@21.0.6`, `@magic-ext/tezos@24.0.6`, `@magic-ext/web3modal-ethers5@1.0.6`, `@magic-ext/webauthn@23.0.6`, `@magic-ext/zilliqa@24.0.6`, `@magic-sdk/commons@25.0.6`, `@magic-sdk/pnp@23.0.7`, `@magic-sdk/provider@29.0.6`
  - Revert "Remove Extension class and rename InternalExtension to MagicExtension" [#882](https://github.com/magiclabs/magic-js/pull/882) ([@Ethella](https://github.com/Ethella))
  - Remove Extension class and rename InternalExtension to MagicExtension [#881](https://github.com/magiclabs/magic-js/pull/881) ([@devin-ai-integration[bot]](https://github.com/devin-ai-integration[bot]) [@Ethella](https://github.com/Ethella))
- `@magic-sdk/pnp@23.0.7`, `@magic-sdk/provider@29.0.6`, `@magic-sdk/react-native-bare@30.0.7`, `@magic-sdk/react-native-expo@30.0.6`, `magic-sdk@29.0.6`
  - Pdeexp 2096 replace ikscodes browser env package in magic js [#877](https://github.com/magiclabs/magic-js/pull/877) ([@otabek-magic](https://github.com/otabek-magic) [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@Ethella](https://github.com/Ethella))
- `@magic-ext/aptos@12.0.6`, `@magic-ext/gdkms@12.0.6`, `@magic-ext/harmony@24.0.6`, `@magic-ext/kadena@1.0.6`, `@magic-ext/sui@1.0.6`, `@magic-ext/web3modal-ethers5@1.0.6`, `@magic-sdk/provider@29.0.6`, `@magic-sdk/react-native-bare@30.0.7`, `@magic-sdk/react-native-expo@30.0.6`, `magic-sdk@29.0.6`
  - chore: remove @ikscodes/browser-env [#842](https://github.com/magiclabs/magic-js/pull/842) ([@otabek-magic](https://github.com/otabek-magic) [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@Ethella](https://github.com/Ethella))
- `@magic-ext/gdkms@12.0.6`, `@magic-sdk/pnp@23.0.7`, `@magic-sdk/provider@29.0.6`, `@magic-sdk/react-native-bare@30.0.7`, `@magic-sdk/react-native-expo@30.0.6`
  - Bump Jest version to 29.7.0 and update related testing dependencies [#873](https://github.com/magiclabs/magic-js/pull/873) ([@devin-ai-integration[bot]](https://github.com/devin-ai-integration[bot]) [@Ethella](https://github.com/Ethella))

#### Authors: 5

- [@devin-ai-integration[bot]](https://github.com/devin-ai-integration[bot])
- [@otabek-magic](https://github.com/otabek-magic)
- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- de666En ([@romashka-btc](https://github.com/romashka-btc))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Apr 03 2025)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@30.0.6`
  - Rn bare [#872](https://github.com/magiclabs/magic-js/pull/872) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Apr 01 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.0.5`
  - remove web3 dependencies [#871](https://github.com/magiclabs/magic-js/pull/871) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Apr 01 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.0.4`, `@magic-sdk/react-native-bare@30.0.4`, `@magic-sdk/react-native-expo@30.0.4`, `magic-sdk@29.0.4`
  - add iframe.contentWindow check [#870](https://github.com/magiclabs/magic-js/pull/870) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Mar 27 2025)

#### 🐛 Bug Fix

- `@magic-ext/aptos@12.0.3`, `@magic-sdk/provider@29.0.3`, `@magic-sdk/react-native-bare@30.0.3`, `@magic-sdk/react-native-expo@30.0.3`, `magic-sdk@29.0.3`
  - Auto checks if iframe exists without outputing any error [#865](https://github.com/magiclabs/magic-js/pull/865) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Mon Mar 24 2025)

#### 🐛 Bug Fix

- `@magic-ext/oauth@23.0.3`, `@magic-ext/oauth2@11.0.2`, `@magic-ext/react-native-bare-oauth@26.0.3`, `@magic-ext/react-native-expo-oauth@26.0.3`
  - bump crypto-js [#864](https://github.com/magiclabs/magic-js/pull/864) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Sat Mar 22 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.0.2`, `@magic-sdk/types@24.18.1`, `magic-sdk@29.0.2`
  - implement checkIframeExists [#863](https://github.com/magiclabs/magic-js/pull/863) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Mar 11 2025)

#### 💥 Breaking Change

- `@magic-ext/oauth2@11.0.0`
  - add skipDIDToken to magic.oauth.getRedirectResult [#862](https://github.com/magiclabs/magic-js/pull/862) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Mar 06 2025)

#### 🐛 Bug Fix

- `@magic-sdk/provider@29.0.1`
  - remove 15s auto success [#861](https://github.com/magiclabs/magic-js/pull/861) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Mon Mar 03 2025)

#### 💥 Breaking Change

- Increase major version [#856](https://github.com/magiclabs/magic-js/pull/856) ([@joshuascan](https://github.com/joshuascan))
- Major version bump [#854](https://github.com/magiclabs/magic-js/pull/854) ([@joshuascan](https://github.com/joshuascan))
- `@magic-sdk/pnp@23.0.0`, `@magic-sdk/provider@29.0.0`
  - Remove deprecated methods [#857](https://github.com/magiclabs/magic-js/pull/857) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Mon Feb 03 2025)

#### 🐛 Bug Fix

- chore: migrate upload-artifact to v4 [#852](https://github.com/magiclabs/magic-js/pull/852) ([@joshuascan](https://github.com/joshuascan))
- `magic-sdk@28.21.1`
  - fix: unable to scroll on ios safari [#851](https://github.com/magiclabs/magic-js/pull/851) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Jan 08 2025)

#### 🚀 Enhancement

- `@magic-ext/web3modal-ethers5@0.2.0`, `@magic-sdk/provider@28.20.0`, `@magic-sdk/types@24.18.0`
  - add web3modal extension [#742](https://github.com/magiclabs/magic-js/pull/742) ([@hcote](https://github.com/hcote) [@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-sdk/provider@28.20.0`, `@magic-sdk/types@24.18.0`
  - Jayhwang nft checkout [#744](https://github.com/magiclabs/magic-js/pull/744) ([@octave08](https://github.com/octave08) jay.hwang@magic.link)

#### Authors: 3

- Gyujeong Hwang ([@octave08](https://github.com/octave08))
- Hunter Cote ([@hcote](https://github.com/hcote))
- Jay Hwang (jay.hwang@magic.link)

---

# (Wed Dec 25 2024)

#### 🚀 Enhancement

- `@magic-ext/farcaster@0.19.0`, `@magic-sdk/types@24.17.0`
  - add cancel event to farcaster [#846](https://github.com/magiclabs/magic-js/pull/846) ([@Ethella](https://github.com/Ethella) [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))
- `@magic-ext/oauth2@9.20.0`
  - add shouldReturnURI to configuration [#723](https://github.com/magiclabs/magic-js/pull/723) ([@mattupham](https://github.com/mattupham) [@Ethella](https://github.com/Ethella))

#### Authors: 3

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Matt Upham ([@mattupham](https://github.com/mattupham))

---

# (Wed Dec 11 2024)

#### 🚀 Enhancement

- `@magic-ext/oauth2@9.19.0`
  - feat: implement seamless telegram login [#843](https://github.com/magiclabs/magic-js/pull/843) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Wed Dec 11 2024)

#### 🐛 Bug Fix

- `@magic-ext/kadena@0.9.1`
  - fix: add accounts param to spirekey send tx [#844](https://github.com/magiclabs/magic-js/pull/844) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Sat Dec 07 2024)

#### 🚀 Enhancement

- `@magic-ext/kadena@0.9.0`
  - feat: spire key methods [#835](https://github.com/magiclabs/magic-js/pull/835) ([@joshuascan](https://github.com/joshuascan) [@hcote](https://github.com/hcote))

#### 🐛 Bug Fix

- `@magic-ext/kadena@0.9.0`
  - update [#839](https://github.com/magiclabs/magic-js/pull/839) ([@hcote](https://github.com/hcote))

#### Authors: 2

- Hunter Cote ([@hcote](https://github.com/hcote))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Dec 05 2024)

#### 🐛 Bug Fix

- fix: typos [#830](https://github.com/magiclabs/magic-js/pull/830) ([@omahs](https://github.com/omahs) [@Ethella](https://github.com/Ethella))
- `@magic-ext/farcaster@0.18.1`
  - farcaster login channel reuse [#841](https://github.com/magiclabs/magic-js/pull/841) ([@hcote](https://github.com/hcote))
- `@magic-ext/algorand@23.18.1`, `@magic-ext/aptos@11.18.1`, `@magic-ext/avalanche@23.18.1`, `@magic-ext/bitcoin@23.18.1`, `@magic-ext/conflux@21.18.1`, `@magic-ext/cosmos@23.18.1`, `@magic-ext/ed25519@19.18.1`, `@magic-ext/farcaster@0.18.1`, `@magic-ext/flow@23.18.1`, `@magic-ext/gdkms@11.18.1`, `@magic-ext/harmony@23.18.1`, `@magic-ext/hedera@1.0.4`, `@magic-ext/icon@23.18.1`, `@magic-ext/kadena@0.8.1`, `@magic-ext/near@23.18.1`, `@magic-ext/oauth@22.18.1`, `@magic-ext/oauth2@9.18.1`, `@magic-ext/oidc@11.18.1`, `@magic-ext/polkadot@23.18.1`, `@magic-ext/react-native-bare-oauth@25.19.1`, `@magic-ext/react-native-expo-oauth@25.19.1`, `@magic-ext/solana@25.19.1`, `@magic-ext/sui@0.19.1`, `@magic-ext/taquito@20.18.1`, `@magic-ext/terra@20.18.1`, `@magic-ext/tezos@23.18.1`, `@magic-ext/webauthn@22.18.1`, `@magic-ext/zilliqa@23.18.1`, `@magic-sdk/commons@24.18.1`, `@magic-sdk/pnp@22.19.1`, `@magic-sdk/provider@28.18.1`, `@magic-sdk/react-native-bare@29.19.1`, `@magic-sdk/react-native-expo@29.19.1`, `@magic-sdk/types@24.16.1`, `magic-sdk@28.19.1`
  - chore: bump eslint version [#834](https://github.com/magiclabs/magic-js/pull/834) ([@otabek-magic](https://github.com/otabek-magic) [@Ethella](https://github.com/Ethella))

#### Authors: 4

- [@otabek-magic](https://github.com/otabek-magic)
- Hunter Cote ([@hcote](https://github.com/hcote))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- omahs ([@omahs](https://github.com/omahs))

---

# (Mon Nov 25 2024)

#### 🚀 Enhancement

- `@magic-ext/oauth2@9.18.0`, `@magic-sdk/types@24.16.0`
  - feat: implement OAuth login with Popup [#828](https://github.com/magiclabs/magic-js/pull/828) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Fri Nov 15 2024)

#### 🐛 Bug Fix

- `@magic-ext/oauth2@9.17.1`
  - feat: add customData property to OAuthRedirectConfiguration [#837](https://github.com/magiclabs/magic-js/pull/837) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Fri Nov 15 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.17.0`, `@magic-sdk/types@24.15.0`
  - feat: implement transition from recover account to update email flow … [#833](https://github.com/magiclabs/magic-js/pull/833) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))
  - Pdeexp 1544 implement magic auth recover account provider [#832](https://github.com/magiclabs/magic-js/pull/832) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Fri Oct 25 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.16.0`, `@magic-sdk/types@24.14.0`
  - Pdeexp 1951 lost device event does not emit whitelabel mfa provider [#826](https://github.com/magiclabs/magic-js/pull/826) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@Ethella](https://github.com/Ethella))

#### 🐛 Bug Fix

- `@magic-sdk/types@24.14.0`
  - feat: add invalid-recovery-code type to loginWithEmailOtp [#827](https://github.com/magiclabs/magic-js/pull/827) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))
  - Pdeexp 1951 lost device event does not emit whitelabel mfa [#825](https://github.com/magiclabs/magic-js/pull/825) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 2

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Oct 25 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.15.0`, `@magic-sdk/types@24.13.0`
  - fix: cancel event for recovery factor [#829](https://github.com/magiclabs/magic-js/pull/829) ([@sukhrobbekodilov](https://github.com/sukhrobbekodilov))

#### Authors: 1

- [@sukhrobbekodilov](https://github.com/sukhrobbekodilov)

---

# (Tue Oct 22 2024)

#### 🚀 Enhancement

- `magic-sdk@28.15.0`
  - feat: add iframe heartbeat implementation. [#816](https://github.com/magiclabs/magic-js/pull/816) ([@khamdam-magic](https://github.com/khamdam-magic))

#### Authors: 1

- [@khamdam-magic](https://github.com/khamdam-magic)

---

# (Fri Oct 18 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.12.0`
  - feat: a new type for malformed phone number [#821](https://github.com/magiclabs/magic-js/pull/821) ([@sukhrobbekodilov](https://github.com/sukhrobbekodilov))

#### Authors: 1

- [@sukhrobbekodilov](https://github.com/sukhrobbekodilov)

---

# (Fri Oct 18 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.13.0`, `@magic-sdk/types@24.11.0`
  - feat: recovery facto whitelabeling [#818](https://github.com/magiclabs/magic-js/pull/818) ([@sukhrobbekodilov](https://github.com/sukhrobbekodilov))

#### 🐛 Bug Fix

- Update .deepsource.toml [#804](https://github.com/magiclabs/magic-js/pull/804) ([@Magic-Brandan](https://github.com/Magic-Brandan))

#### Authors: 2

- [@Magic-Brandan](https://github.com/Magic-Brandan)
- [@sukhrobbekodilov](https://github.com/sukhrobbekodilov)

---

# (Thu Oct 10 2024)

#### 🚀 Enhancement

- `@magic-ext/kadena@0.2.0`
  - kadena [#813](https://github.com/magiclabs/magic-js/pull/813) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Thu Oct 10 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.10.0`
  - feat: add ping pong types for heartbeat [#815](https://github.com/magiclabs/magic-js/pull/815) ([@khamdam-magic](https://github.com/khamdam-magic))

#### Authors: 1

- [@khamdam-magic](https://github.com/khamdam-magic)

---

# (Wed Sep 25 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.11.0`, `@magic-sdk/types@24.9.0`
  - White label support for MFA | Should not be merged before Mandrake [#808](https://github.com/magiclabs/magic-js/pull/808) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### 🐛 Bug Fix

- `@magic-sdk/types@24.9.0`
  - Pdeexp 1711 disable mfa flow types [#811](https://github.com/magiclabs/magic-js/pull/811) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Mon Sep 16 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.8.0`
  - feat: implement disable MFA types [#812](https://github.com/magiclabs/magic-js/pull/812) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov))

#### Authors: 1

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)

---

# (Fri Sep 13 2024)

#### 🐛 Bug Fix

- `@magic-ext/cosmos@23.9.1`
  - add cosmos method [#809](https://github.com/magiclabs/magic-js/pull/809) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Wed Sep 11 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.7.0`
  - feat: implement new events for MFA whitelabel [#803](https://github.com/magiclabs/magic-js/pull/803) ([@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov) [@bcleary06](https://github.com/bcleary06))

#### 🐛 Bug Fix

- `@magic-ext/cosmos@23.9.0`
  - fix: move prefix to options, rename [#807](https://github.com/magiclabs/magic-js/pull/807) ([@hcote](https://github.com/hcote))

#### Authors: 3

- [@sherzod-bakhodirov](https://github.com/sherzod-bakhodirov)
- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Wed Sep 11 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.6.0`
  - fix: export common types [#806](https://github.com/magiclabs/magic-js/pull/806) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Wed Sep 11 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.5.0`
  - feat: add UiEventsEmit type [#805](https://github.com/magiclabs/magic-js/pull/805) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Mon Sep 09 2024)

#### 🐛 Bug Fix

- `@magic-ext/cosmos@23.6.1`
  - cosmos update [#801](https://github.com/magiclabs/magic-js/pull/801) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Fri Sep 06 2024)

#### 🚀 Enhancement

- `@magic-sdk/react-native-bare@29.7.0`, `@magic-sdk/react-native-expo@29.7.0`
  - fix: remount the webview after inactivity before posting a message to avoid timeouts [#798](https://github.com/magiclabs/magic-js/pull/798) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Tue Sep 03 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.6.0`, `@magic-sdk/types@24.4.0`
  - Enable whitelabel customization for sms login [#768](https://github.com/magiclabs/magic-js/pull/768) ([@khamdam-magic](https://github.com/khamdam-magic))

#### 🐛 Bug Fix

- `magic-sdk@28.6.0`
  - fix: on iOS Safari it shows a white screen when using display: 'block', visibility: 'hidden' [#788](https://github.com/magiclabs/magic-js/pull/788) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 2

- [@khamdam-magic](https://github.com/khamdam-magic)
- [@romin-halltari](https://github.com/romin-halltari)

---

# (Mon Aug 19 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.5.0`, `@magic-sdk/types@24.3.0`
  - feat: added new event for controlling close by user [#781](https://github.com/magiclabs/magic-js/pull/781) ([@sukhrobbekodilov](https://github.com/sukhrobbekodilov))

#### 🐛 Bug Fix

- `@magic-sdk/provider@28.5.0`, `@magic-sdk/types@24.3.0`
  - feat: added new event for controlling close by user [#783](https://github.com/magiclabs/magic-js/pull/783) ([@sukhrobbekodilov](https://github.com/sukhrobbekodilov))

#### Authors: 1

- [@sukhrobbekodilov](https://github.com/sukhrobbekodilov)

---

# (Tue Aug 13 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.4.0`, `@magic-sdk/types@24.2.0`
  - Enable MFA to be standalone flow [#778](https://github.com/magiclabs/magic-js/pull/778) ([@Ethella](https://github.com/Ethella))

#### 🐛 Bug Fix

- `@magic-sdk/provider@28.4.0`
  - Revert unexpected master changes [#780](https://github.com/magiclabs/magic-js/pull/780) ([@Ethella](https://github.com/Ethella))

#### ⚠️ Pushed to `master`

- detectOpenHandles ([@Ethella](https://github.com/Ethella))
- `@magic-ext/aptos@11.4.0`, `@magic-ext/gdkms@11.4.0`, `@magic-ext/harmony@23.4.0`, `@magic-ext/sui@0.5.0`, `@magic-sdk/provider@28.4.0`, `@magic-sdk/react-native-bare@29.4.0`, `@magic-sdk/react-native-expo@29.4.0`, `magic-sdk@28.4.0`
  - silent console.warn and error in tests ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Aug 09 2024)

#### 🐛 Bug Fix

- `magic-sdk@28.3.1`
  - change display css to visibility [#772](https://github.com/magiclabs/magic-js/pull/772) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Thu Aug 08 2024)

#### 🚀 Enhancement

- `@magic-sdk/types@24.1.0`
  - Add new types for whitelabel sms [#777](https://github.com/magiclabs/magic-js/pull/777) ([@khamdam-magic](https://github.com/khamdam-magic))
- `@magic-ext/oauth@22.3.0`, `@magic-ext/oauth2@9.3.0`, `@magic-ext/oidc@11.3.0`, `@magic-ext/react-native-bare-oauth@25.3.0`, `@magic-ext/react-native-expo-oauth@25.3.0`
  - Chore/pdeexp 1658 update login sdk method to handle did lifespan [#775](https://github.com/magiclabs/magic-js/pull/775) ([@otabek-magic](https://github.com/otabek-magic))

#### 🐛 Bug Fix

- INF-311 add codeowners [#769](https://github.com/magiclabs/magic-js/pull/769) ([@andrew-magic](https://github.com/andrew-magic))
- `@magic-sdk/provider@28.3.0`, `@magic-sdk/types@24.1.0`
  - Added event due to the ticket:PDEEXP-1393 [#770](https://github.com/magiclabs/magic-js/pull/770) (sukhrobbekodilov@204-108.ip.sola.uz [@sukhrobbekodilov](https://github.com/sukhrobbekodilov))
  - feat: Added new event type in order to prevent typescript error [#773](https://github.com/magiclabs/magic-js/pull/773) ([@sukhrobbekodilov](https://github.com/sukhrobbekodilov))
- `@magic-ext/oauth@22.3.0`, `@magic-ext/oauth2@9.3.0`, `@magic-ext/react-native-bare-oauth@25.3.0`, `@magic-ext/react-native-expo-oauth@25.3.0`, `@magic-sdk/provider@28.3.0`, `@magic-sdk/types@24.1.0`
  - add lifespan parameter to login methods [#771](https://github.com/magiclabs/magic-js/pull/771) ([@otabek-magic](https://github.com/otabek-magic))

#### Authors: 5

- [@andrew-magic](https://github.com/andrew-magic)
- [@khamdam-magic](https://github.com/khamdam-magic)
- [@otabek-magic](https://github.com/otabek-magic)
- [@sukhrobbekodilov](https://github.com/sukhrobbekodilov)
- Sukhrobbek Odilov (sukhrobbekodilov@204-108.ip.sola.uz)

---

# (Wed Jul 17 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.2.1`
  - Open native app when mobile, in mainframe [#767](https://github.com/magiclabs/magic-js/pull/767) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Wed Jul 17 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.2.0`
  - feat: add onramperParams arg to showUI [#766](https://github.com/magiclabs/magic-js/pull/766) ([@romin-halltari](https://github.com/romin-halltari))

#### 🐛 Bug Fix

- `@magic-ext/solana@25.3.0`
  - fix: partialSignTransaction return type is Uint8Array [#765](https://github.com/magiclabs/magic-js/pull/765) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Mon Jul 15 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.1.1`
  - Do not open native farcaster app on mobile [#764](https://github.com/magiclabs/magic-js/pull/764) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Thu Jul 11 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@28.1.0`
  - Fix: consider the provider ready after 15s even if the message hasn't arrived [#760](https://github.com/magiclabs/magic-js/pull/760) ([@romin-halltari](https://github.com/romin-halltari))

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.1.0`
  - fix: remove farcaster deps [#758](https://github.com/magiclabs/magic-js/pull/758) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 2

- [@romin-halltari](https://github.com/romin-halltari)
- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Fri Jun 28 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.0.6`
  - fix: fix mobile, move channel logic to magic-ext/farcaster [#755](https://github.com/magiclabs/magic-js/pull/755) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Wed Jun 26 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.0.5`
  - fix: move logic to outside of handle function [#754](https://github.com/magiclabs/magic-js/pull/754) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Mon Jun 24 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.0.4`
  - fix: iOS async popup [#753](https://github.com/magiclabs/magic-js/pull/753) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Fri Jun 21 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.0.3`
  - Fix: farcaster mobile login [#752](https://github.com/magiclabs/magic-js/pull/752) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Thu Jun 20 2024)

#### 🐛 Bug Fix

- `@magic-ext/farcaster@0.0.2`
  - feat: Add farcaster extension [#750](https://github.com/magiclabs/magic-js/pull/750) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Tue Jun 18 2024)

#### 🐛 Bug Fix

- `@magic-sdk/types@24.0.5`
  - Add farcaster event types [#751](https://github.com/magiclabs/magic-js/pull/751) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Fri Jun 07 2024)

#### 🐛 Bug Fix

- `@magic-sdk/types@24.0.4`
  - update intermediary types [#749](https://github.com/magiclabs/magic-js/pull/749) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Thu Jun 06 2024)

#### 🐛 Bug Fix

- `@magic-sdk/types@24.0.3`
  - Pdeexp 1279 done event not firing in whitelabel email login flow [#748](https://github.com/magiclabs/magic-js/pull/748) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Jun 06 2024)

#### 🐛 Bug Fix

- `@magic-sdk/types@24.0.2`
  - Add two more events for EmailOTP [#746](https://github.com/magiclabs/magic-js/pull/746) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Mon May 20 2024)

#### 🚀 Enhancement

- `@magic-ext/solana@25.1.0`
  - Add partialSignTransaction in sol-ext [#743](https://github.com/magiclabs/magic-js/pull/743) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-ext/solana@25.1.0`
  - Fix type mismatch for signTransaction in sol-ext [#693](https://github.com/magiclabs/magic-js/pull/693) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Wed Apr 24 2024)

#### 🐛 Bug Fix

- `@magic-ext/sui@0.1.1`
  - sui [#739](https://github.com/magiclabs/magic-js/pull/739) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Thu Apr 11 2024)

#### 🐛 Bug Fix

- ci: add .deepsource.toml [#728](https://github.com/magiclabs/magic-js/pull/728) ([@deepsource-autofix[bot]](https://github.com/deepsource-autofix[bot]) [@bcleary06](https://github.com/bcleary06))
- `magic-sdk@28.0.3`
  - allow clipboard access for the iframe [#704](https://github.com/magiclabs/magic-js/pull/704) ([@Dizigen](https://github.com/Dizigen) [@bcleary06](https://github.com/bcleary06))

#### Authors: 3

- [@deepsource-autofix[bot]](https://github.com/deepsource-autofix[bot])
- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Mon Apr 01 2024)

#### 🐛 Bug Fix

- `@magic-sdk/provider@28.0.2`, `@magic-sdk/types@24.0.1`
  - rebuild rpc types [#736](https://github.com/magiclabs/magic-js/pull/736) ([@joshuascan](https://github.com/joshuascan))

#### ⚠️ Pushed to `master`

- `@magic-sdk/provider@28.0.2`
  - Revert "test" ([@joshuascan](https://github.com/joshuascan))
  - test ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Sat Mar 23 2024)

#### 🐛 Bug Fix

- readme change [#731](https://github.com/magiclabs/magic-js/pull/731) ([@joshuascan](https://github.com/joshuascan))
- `@magic-sdk/provider@28.0.1`
  - readme edit [#732](https://github.com/magiclabs/magic-js/pull/732) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Mar 22 2024)

#### 🐛 Bug Fix

- revert --dry-run [#730](https://github.com/magiclabs/magic-js/pull/730) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/oauth@22.0.1`
  - Pdeexp 681 fix magic js launching script [#729](https://github.com/magiclabs/magic-js/pull/729) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Mar 22 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@9.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-sdk/provider@28.0.0`, `@magic-sdk/types@24.0.0`
  - Add private key reveal method [#699](https://github.com/magiclabs/magic-js/pull/699) ([@joshuascan](https://github.com/joshuascan))
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/provider@28.0.0`, `@magic-sdk/react-native-bare@29.0.0`, `@magic-sdk/react-native-expo@29.0.0`, `@magic-sdk/types@24.0.0`
  - Reverts - Adds Response Time out Error to RN SDKs [#725](https://github.com/magiclabs/magic-js/pull/725) ([@Ariflo](https://github.com/Ariflo))
  - Adds Response Time out Error to RN SDKs [#721](https://github.com/magiclabs/magic-js/pull/721) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@9.0.0`
  - Add ability to use server callback url for start of oauth2 flow [#715](https://github.com/magiclabs/magic-js/pull/715) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🐛 Bug Fix

- Update Auto to latest in an attempt to fix versioning error [#726](https://github.com/magiclabs/magic-js/pull/726) ([@Ariflo](https://github.com/Ariflo))
- Update Pull Request Template [#719](https://github.com/magiclabs/magic-js/pull/719) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/provider@28.0.0`, `@magic-sdk/types@24.0.0`
  - Add an option for crypto-checkout [#727](https://github.com/magiclabs/magic-js/pull/727) ([@octave08](https://github.com/octave08))
- `@magic-ext/oauth2@9.0.0`
  - updates readme [#724](https://github.com/magiclabs/magic-js/pull/724) ([@joshuascan](https://github.com/joshuascan))
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/types@24.0.0`
  - Removes `product_announcement` from JsonRpcResponsePayload [#720](https://github.com/magiclabs/magic-js/pull/720) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 4

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Jay Hwang ([@octave08](https://github.com/octave08))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Mar 15 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@8.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-sdk/provider@27.0.0`, `@magic-sdk/react-native-bare@28.0.0`, `@magic-sdk/react-native-expo@28.0.0`, `@magic-sdk/types@23.0.0`
  - Reverts - Adds Response Time out Error to RN SDKs [#725](https://github.com/magiclabs/magic-js/pull/725) ([@Ariflo](https://github.com/Ariflo))
  - Adds Response Time out Error to RN SDKs [#721](https://github.com/magiclabs/magic-js/pull/721) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@8.0.0`
  - Add ability to use server callback url for start of oauth2 flow [#715](https://github.com/magiclabs/magic-js/pull/715) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/provider@27.0.0`, `@magic-sdk/types@23.0.0`
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- Update Pull Request Template [#719](https://github.com/magiclabs/magic-js/pull/719) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@8.0.0`
  - updates readme [#724](https://github.com/magiclabs/magic-js/pull/724) ([@joshuascan](https://github.com/joshuascan))
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/types@23.0.0`
  - Removes `product_announcement` from JsonRpcResponsePayload [#720](https://github.com/magiclabs/magic-js/pull/720) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 3

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Thu Mar 14 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@7.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-sdk/provider@27.0.0`, `@magic-sdk/react-native-bare@28.0.0`, `@magic-sdk/react-native-expo@28.0.0`, `@magic-sdk/types@23.0.0`
  - Adds Response Time out Error to RN SDKs [#721](https://github.com/magiclabs/magic-js/pull/721) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@7.0.0`
  - Add ability to use server callback url for start of oauth2 flow [#715](https://github.com/magiclabs/magic-js/pull/715) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/provider@27.0.0`, `@magic-sdk/types@23.0.0`
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- Update Pull Request Template [#719](https://github.com/magiclabs/magic-js/pull/719) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@7.0.0`
  - updates readme [#724](https://github.com/magiclabs/magic-js/pull/724) ([@joshuascan](https://github.com/joshuascan))
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/types@23.0.0`
  - Removes `product_announcement` from JsonRpcResponsePayload [#720](https://github.com/magiclabs/magic-js/pull/720) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 3

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Sat Mar 09 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@6.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-sdk/provider@26.0.0`, `@magic-sdk/react-native-bare@27.0.0`, `@magic-sdk/react-native-expo@27.0.0`, `@magic-sdk/types@22.0.0`
  - Adds Response Time out Error to RN SDKs [#721](https://github.com/magiclabs/magic-js/pull/721) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@6.0.0`
  - Add ability to use server callback url for start of oauth2 flow [#715](https://github.com/magiclabs/magic-js/pull/715) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/provider@26.0.0`, `@magic-sdk/types@22.0.0`
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- Update Pull Request Template [#719](https://github.com/magiclabs/magic-js/pull/719) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/types@22.0.0`
  - Removes `product_announcement` from JsonRpcResponsePayload [#720](https://github.com/magiclabs/magic-js/pull/720) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@6.0.0`
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 2

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Thu Feb 29 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@5.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-ext/oauth2@5.0.0`
  - Add ability to use server callback url for start of oauth2 flow [#715](https://github.com/magiclabs/magic-js/pull/715) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/provider@25.0.0`, `@magic-sdk/types@21.0.0`
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- Update Pull Request Template [#719](https://github.com/magiclabs/magic-js/pull/719) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/types@21.0.0`
  - Removes `product_announcement` from JsonRpcResponsePayload [#720](https://github.com/magiclabs/magic-js/pull/720) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth2@5.0.0`
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 2

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Wed Feb 28 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@4.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-ext/oauth2@4.0.0`
  - Add ability to use server callback url for start of oauth2 flow [#715](https://github.com/magiclabs/magic-js/pull/715) ([@patjacobs-magic](https://github.com/patjacobs-magic))
- `@magic-sdk/provider@25.0.0`, `@magic-sdk/types@21.0.0`
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- `@magic-ext/oauth2@4.0.0`
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 2

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Tue Feb 27 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@3.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-sdk/provider@24.0.0`, `@magic-sdk/types@20.0.0`
  - Add new "Product Announcement" Relayer Message Type [#718](https://github.com/magiclabs/magic-js/pull/718) ([@Ariflo](https://github.com/Ariflo))
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- `@magic-ext/oauth2@3.0.0`
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 2

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Mon Feb 26 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@2.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🚀 Enhancement

- `@magic-sdk/provider@23.0.0`, `@magic-sdk/types@19.0.0`
  - Warn developers of Coming Deprecation of Universal Wallet API Keys [#716](https://github.com/magiclabs/magic-js/pull/716) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- `@magic-ext/oauth2@2.0.0`
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 2

- [@patjacobs-magic](https://github.com/patjacobs-magic)
- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Thu Feb 22 2024)

#### 💥 Breaking Change

- `@magic-ext/oauth2@1.0.0`
  - Fixing publishing related to "auto" bug [#714](https://github.com/magiclabs/magic-js/pull/714) ([@patjacobs-magic](https://github.com/patjacobs-magic))
  - OAuth 2: fix publishing [#712](https://github.com/magiclabs/magic-js/pull/712) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### 🐛 Bug Fix

- `@magic-ext/oauth2@1.0.0`
  - New OAuth 2 ext package [#710](https://github.com/magiclabs/magic-js/pull/710) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 1

- [@patjacobs-magic](https://github.com/patjacobs-magic)

---

# (Sat Feb 10 2024)

#### 🐛 Bug Fix

- `@magic-sdk/types@18.1.1`
  - updateEmail: Adds event for email already exists [#709](https://github.com/magiclabs/magic-js/pull/709) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Feb 09 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@22.1.0`, `@magic-sdk/types@18.1.0`
  - [FEAT]: adding meta field to @magic-sdk magic constructor [#708](https://github.com/magiclabs/magic-js/pull/708) ([@bengriffin1](https://github.com/bengriffin1))

#### Authors: 1

- Ben Griffin ([@bengriffin1](https://github.com/bengriffin1))

---

# (Fri Feb 02 2024)

#### 🐛 Bug Fix

- `@magic-ext/webauthn@16.0.1`, `@magic-sdk/commons@18.0.1`, `@magic-sdk/pnp@16.0.1`, `@magic-sdk/provider@22.0.1`, `@magic-sdk/react-native-bare@23.0.1`, `@magic-sdk/react-native-expo@23.0.1`, `@magic-sdk/types@18.0.1`, `magic-sdk@22.0.1`
  - Add npm provenance [#703](https://github.com/magiclabs/magic-js/pull/703) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Sat Jan 20 2024)

#### 💥 Breaking Change

- `@magic-sdk/provider@22.0.0`, `@magic-sdk/types@18.0.0`
  - Enable whitelabel for updateEmail flow [#700](https://github.com/magiclabs/magic-js/pull/700) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Jan 02 2024)

#### 🚀 Enhancement

- `@magic-sdk/provider@21.5.0`
  - Use storage for faster calls to `isLoggedIn` on mobile [#689](https://github.com/magiclabs/magic-js/pull/689) ([@romin-halltari](https://github.com/romin-halltari) rominhalltari@rohat92phx.lan)

#### 🐛 Bug Fix

- `@magic-ext/oauth@15.6.0`
  - Fix: use default import of crypto-js to fix unresolved imports after build [#694](https://github.com/magiclabs/magic-js/pull/694) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 2

- [@romin-halltari](https://github.com/romin-halltari)
- Romin Halltari (rominhalltari@rohat92phx.lan)

---

# (Fri Dec 22 2023)

#### 🚀 Enhancement

- `@magic-ext/solana@18.3.0`
  - Fix type mismatch for signMessage in solana-ext [#691](https://github.com/magiclabs/magic-js/pull/691) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-ext/oauth@15.5.0`
  - move crypto-js to dependencies [#692](https://github.com/magiclabs/magic-js/pull/692) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Jay Hwang ([@octave08](https://github.com/octave08))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Dec 20 2023)

#### 🐛 Bug Fix

- `@magic-ext/oidc@4.4.2`
  - New token publishing attempt [#688](https://github.com/magiclabs/magic-js/pull/688) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Dec 15 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@21.4.1`, `@magic-sdk/react-native-bare@22.4.1`, `@magic-sdk/react-native-expo@22.4.1`
  - Fix multiple network setups for React Native SDKs [#687](https://github.com/magiclabs/magic-js/pull/687) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Thu Dec 14 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@21.4.0`, `@magic-sdk/types@17.3.0`
  - Split key device share [#678](https://github.com/magiclabs/magic-js/pull/678) ([@Dizigen](https://github.com/Dizigen))

#### 🐛 Bug Fix

- `@magic-ext/react-native-bare-oauth@18.1.0`
  - Remove auth extension [#682](https://github.com/magiclabs/magic-js/pull/682) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- David He ([@Dizigen](https://github.com/Dizigen))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Nov 29 2023)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@22.3.4`, `@magic-sdk/react-native-expo@22.3.4`
  - Fix: increase netinfo version range [#677](https://github.com/magiclabs/magic-js/pull/677) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Tue Nov 28 2023)

#### 🐛 Bug Fix

- add types to scaffolding export [#671](https://github.com/magiclabs/magic-js/pull/671) ([@joshuascan](https://github.com/joshuascan))
- `@magic-sdk/provider@21.3.1`, `@magic-sdk/react-native-bare@22.3.2`, `@magic-sdk/react-native-expo@22.3.2`
  - Fix: Allow implementers of `view-controller` to set if it's connected to the internet, and reject requests when `isConnectedToInternet` is `false` [#673](https://github.com/magiclabs/magic-js/pull/673) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 2

- [@romin-halltari](https://github.com/romin-halltari)
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Nov 21 2023)

#### 🐛 Bug Fix

- `@magic-ext/algorand@16.3.1`, `@magic-ext/auth@4.3.1`, `@magic-ext/avalanche@16.3.1`, `@magic-ext/bitcoin@16.3.1`, `@magic-ext/conflux@14.3.1`, `@magic-ext/cosmos@16.3.1`, `@magic-ext/ed25519@12.3.1`, `@magic-ext/flow@16.3.1`, `@magic-ext/gdkms@4.3.1`, `@magic-ext/harmony@16.3.1`, `@magic-ext/hedera@1.0.3`, `@magic-ext/icon@16.3.1`, `@magic-ext/near@16.3.1`, `@magic-ext/oauth@15.3.1`, `@magic-ext/oidc@4.3.1`, `@magic-ext/polkadot@16.3.1`, `@magic-ext/react-native-bare-oauth@18.0.1`, `@magic-ext/react-native-expo-oauth@18.0.1`, `@magic-ext/taquito@13.3.1`, `@magic-ext/terra@13.3.1`, `@magic-ext/tezos@16.3.1`, `@magic-ext/webauthn@15.3.1`, `@magic-ext/zilliqa@16.3.1`
  - Fix TypeScript resolution for @magic-ext/* packages when using modern module resolution (node16 etc) [#670](https://github.com/magiclabs/magic-js/pull/670) ([@rjwebb](https://github.com/rjwebb) [@joshuascan](https://github.com/joshuascan))

#### Authors: 2

- Bob Webb ([@rjwebb](https://github.com/rjwebb))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Tue Nov 21 2023)

#### 💥 Breaking Change

- `@magic-ext/react-native-bare-oauth@18.0.0`, `@magic-ext/react-native-expo-oauth@18.0.0`
  - Revert "Rename: ready -> checkIsReadyForRequest and isReady -> isReadyForRequest" [#668](https://github.com/magiclabs/magic-js/pull/668) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Mon Nov 20 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@21.3.0`, `@magic-sdk/react-native-bare@22.3.0`, `@magic-sdk/react-native-expo@22.3.0`
  - Add `useInternetConnection` hook to track internet connectivity changes [#665](https://github.com/magiclabs/magic-js/pull/665) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Thu Nov 16 2023)

#### 🐛 Bug Fix

- `@magic-ext/react-native-bare-oauth@17.0.2`, `@magic-ext/react-native-expo-oauth@17.0.2`
  - Add README for `react-native-bare-oauth` and `react-native-expo-oauth` [#666](https://github.com/magiclabs/magic-js/pull/666) ([@romin-halltari](https://github.com/romin-halltari))

#### Authors: 1

- [@romin-halltari](https://github.com/romin-halltari)

---

# (Tue Nov 14 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@21.2.1`
  - Injectable webcrypto jwt for session persistence [#635](https://github.com/magiclabs/magic-js/pull/635) ([@Dizigen](https://github.com/Dizigen))

#### Authors: 1

- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Mon Nov 13 2023)

#### 💥 Breaking Change

- `@magic-ext/react-native-bare-oauth@17.0.0`, `@magic-ext/react-native-expo-oauth@17.0.0`
  - Rename loginWithPopup to loginWithRedirect to match web sdk [#663](https://github.com/magiclabs/magic-js/pull/663) ([@romin-halltari](https://github.com/romin-halltari))

#### 🐛 Bug Fix

- `@magic-ext/solana@18.0.0`
  - Add types to sign methods to avoid returning 'any' type [#662](https://github.com/magiclabs/magic-js/pull/662) ([@octave08](https://github.com/octave08))

#### Authors: 2

- [@romin-halltari](https://github.com/romin-halltari)
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Wed Nov 08 2023)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@22.2.1`, `@magic-sdk/react-native-expo@22.2.1`
  - Adds optional backgroundColor prop to Relayer component [#661](https://github.com/magiclabs/magic-js/pull/661) ([@romin-halltari](https://github.com/romin-halltari))
- `@magic-ext/solana@17.2.1`
  - Jayhwang sc 90219 signature verification error solana nova [#660](https://github.com/magiclabs/magic-js/pull/660) ([@octave08](https://github.com/octave08))

#### Authors: 2

- [@romin-halltari](https://github.com/romin-halltari)
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Tue Oct 24 2023)

#### 🚀 Enhancement

- `@magic-ext/solana@17.2.0`
  - Add support for versioned transaction in Solana [#652](https://github.com/magiclabs/magic-js/pull/652) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-sdk/types@17.2.0`
  - allow sepolia for network key [#646](https://github.com/magiclabs/magic-js/pull/646) ([@hcote](https://github.com/hcote))

#### Authors: 2

- Hunter Cote ([@hcote](https://github.com/hcote))
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Fri Oct 20 2023)

#### 🐛 Bug Fix

- `@magic-sdk/types@17.1.1`
  - Change NFTCheckoutRequest type [#649](https://github.com/magiclabs/magic-js/pull/649) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Thu Oct 19 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@21.1.0`, `@magic-sdk/types@17.1.0`
  - Adds template name to loginWithOTP and loginWithMagicLink [#643](https://github.com/magiclabs/magic-js/pull/643) ([@chrisdakin-magic](https://github.com/chrisdakin-magic))

#### Authors: 1

- Chris Dakin ([@chrisdakin-magic](https://github.com/chrisdakin-magic))

---

# (Fri Oct 13 2023)

#### 💥 Breaking Change

- `@magic-sdk/provider@21.0.0`
  - Have the constructor preload iframe assets by default, with optional SDK flag to defer preloading [#634](https://github.com/magiclabs/magic-js/pull/634) ([@Dizigen](https://github.com/Dizigen))

#### Authors: 1

- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Wed Oct 11 2023)

#### 🐛 Bug Fix

- `@magic-ext/algorand@15.1.2`, `@magic-ext/avalanche@15.1.2`, `@magic-ext/conflux@13.1.2`, `@magic-ext/cosmos@15.1.2`, `@magic-ext/ed25519@11.1.2`, `@magic-ext/flow@15.1.2`, `@magic-ext/hedera@1.0.2`, `@magic-ext/icon@15.1.2`, `@magic-ext/near@15.1.2`, `@magic-ext/polkadot@15.1.2`, `@magic-ext/solana@16.1.2`, `@magic-ext/taquito@12.1.2`, `@magic-ext/terra@12.1.2`, `@magic-ext/tezos@15.1.2`, `@magic-ext/webauthn@14.1.2`, `@magic-ext/zilliqa@15.1.2`
  - Removes React Native entrypoint from all extension's package.json [#644](https://github.com/magiclabs/magic-js/pull/644) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Sat Oct 07 2023)

#### 🐛 Bug Fix

- `@magic-ext/oauth@14.1.2`
  - Fix crypto-js type [#641](https://github.com/magiclabs/magic-js/pull/641) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 1

- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Mon Oct 02 2023)

#### 🐛 Bug Fix

- `@magic-sdk/types@17.0.2`
  - Add expire email OTP to LoginWithEmailOTPEventOnReceived type [#639](https://github.com/magiclabs/magic-js/pull/639) ([@patjacobs-magic](https://github.com/patjacobs-magic))

#### Authors: 1

- [@patjacobs-magic](https://github.com/patjacobs-magic)

---

# (Fri Sep 29 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@20.1.0`
  - improve generateKey logic [#636](https://github.com/magiclabs/magic-js/pull/636) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Sep 28 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@20.0.3`, `@magic-sdk/types@17.0.1`
  - Jayhwang sc 87905 gas subsidy change sendgaslesstransaction [#638](https://github.com/magiclabs/magic-js/pull/638) ([@octave08](https://github.com/octave08))

#### ⚠️ Pushed to `master`

- `@magic-sdk/provider@20.0.3`
  - undo push into master ([@Dizigen](https://github.com/Dizigen))
  - Force the constructor to preload the iframe. ([@Dizigen](https://github.com/Dizigen))

#### Authors: 2

- David He ([@Dizigen](https://github.com/Dizigen))
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Fri Sep 22 2023)

#### 🐛 Bug Fix

- `@magic-ext/flow@15.0.3`
  - adds cdnGlobalName to flow package.json [#630](https://github.com/magiclabs/magic-js/pull/630) ([@joshuascan](https://github.com/joshuascan))

#### Authors: 1

- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Wed Sep 20 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@20.0.2`
  - Removes Deprecation Warnings for`@magic-ext/auth` methods [#629](https://github.com/magiclabs/magic-js/pull/629) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oauth@14.0.2`
  - Update @magic-ext/oauth crypto-js es module dependency [#627](https://github.com/magiclabs/magic-js/pull/627) ([@ysm-dev](https://github.com/ysm-dev))

#### Authors: 2

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))

---

# (Thu Sep 14 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@20.0.1`
  - Jayhwang sc 86422 implement magic wallet sendgaslesstxn 2 [#625](https://github.com/magiclabs/magic-js/pull/625) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Thu Sep 14 2023)

#### 💥 Breaking Change

- `@magic-ext/auth@3.0.0`, `@magic-sdk/provider@20.0.0`, `@magic-sdk/types@17.0.0`
  - Jerryliu sc 83009 deprecate updatephonenumber in sdk [#598](https://github.com/magiclabs/magic-js/pull/598) ([@Ethella](https://github.com/Ethella) [@chrisdakin-magic](https://github.com/chrisdakin-magic))

#### Authors: 2

- Chris Dakin ([@chrisdakin-magic](https://github.com/chrisdakin-magic))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Sep 14 2023)

#### 🚀 Enhancement

- `@magic-ext/auth@2.4.0`, `@magic-sdk/provider@19.4.0`, `@magic-sdk/react-native-bare@20.4.0`, `@magic-sdk/react-native-expo@20.4.0`, `@magic-sdk/types@16.4.0`, `magic-sdk@19.4.0`
  - Jayhwang sc 86422 implement magic wallet sendgaslesstxn [#622](https://github.com/magiclabs/magic-js/pull/622) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-ext/oauth@13.4.0`
  - import extension from @magic-sdk/commons instead of magick-sdk [#618](https://github.com/magiclabs/magic-js/pull/618) ([@Dizigen](https://github.com/Dizigen))

#### Authors: 2

- David He ([@Dizigen](https://github.com/Dizigen))
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Wed Aug 23 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@19.3.1`, `@magic-sdk/types@16.3.1`
  - Jayhwang sc 85078 update response type for nft purchase [#612](https://github.com/magiclabs/magic-js/pull/612) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Wed Aug 16 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@19.3.0`, `@magic-sdk/types@16.3.0`
  - Josh sc 75022 standalone update email v2 [#599](https://github.com/magiclabs/magic-js/pull/599) ([@joshuascan](https://github.com/joshuascan))

#### 🐛 Bug Fix

- Update CHANGELOG.md [#608](https://github.com/magiclabs/magic-js/pull/608) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Josh Scanlan ([@joshuascan](https://github.com/joshuascan))

---

# (Fri Aug 11 2023)

#### 🚀 Enhancement

- `@magic-ext/auth@2.2.0`
  - no need to check for sdk platform here. [#605](https://github.com/magiclabs/magic-js/pull/605) ([@Dizigen](https://github.com/Dizigen))

#### 🐛 Bug Fix

- `@magic-sdk/provider@19.2.0`, `@magic-sdk/types@16.2.0`
  - Jayhwang type issues [#606](https://github.com/magiclabs/magic-js/pull/606) ([@octave08](https://github.com/octave08))

#### Authors: 2

- David He ([@Dizigen](https://github.com/Dizigen))
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Thu Aug 10 2023)

#### 🐛 Bug Fix

- `@magic-ext/hedera@1.0.1`
  - Set peer dependency for hedera [#604](https://github.com/magiclabs/magic-js/pull/604) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Wed Aug 09 2023)

#### 🚀 Enhancement

- `@magic-ext/harmony@14.2.0`
  - republish harmony ext [#603](https://github.com/magiclabs/magic-js/pull/603) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Tue Aug 08 2023)

#### 🚀 Enhancement

- `@magic-ext/auth@2.1.0`, `@magic-sdk/provider@19.1.0`, `@magic-sdk/types@16.1.0`
  - Jerryliu sc 81984 update loginwithemailotp interface with new [#596](https://github.com/magiclabs/magic-js/pull/596) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@Ariflo](https://github.com/Ariflo) [@Ethella](https://github.com/Ethella))

#### 🐛 Bug Fix

- [minor] Improve dev.ts script for watch & rebuild dependencies [#601](https://github.com/magiclabs/magic-js/pull/601) ([@ysm-dev](https://github.com/ysm-dev))
- `@magic-sdk/provider@19.1.0`, `@magic-sdk/types@16.1.0`
  - Implement nft.transfer api [#602](https://github.com/magiclabs/magic-js/pull/602) ([@ysm-dev](https://github.com/ysm-dev))

#### 🔩 Dependency Updates

- Bump word-wrap from 1.2.3 to 1.2.4 [#584](https://github.com/magiclabs/magic-js/pull/584) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 4

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Chris Yang ([@ysm-dev](https://github.com/ysm-dev))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Aug 03 2023)

#### 💥 Breaking Change

- `@magic-ext/hedera@1.0.0`
  - [82686] revive hedera extension [#597](https://github.com/magiclabs/magic-js/pull/597) ([@makrandgupta](https://github.com/makrandgupta) [@harryEth](https://github.com/harryEth) [@hcote](https://github.com/hcote))

#### Authors: 3

- [@harryEth](https://github.com/harryEth)
- Hunter Cote ([@hcote](https://github.com/hcote))
- Makrand Gupta ([@makrandgupta](https://github.com/makrandgupta))

---

# (Thu Jul 27 2023)

#### 💥 Breaking Change

-  `@magic-ext/algorand@14.0.0, @magic-ext/aptos@2.0.0, @magic-ext/auth@2.0.0, @magic-ext/avalanche@14.0.0, @magic-ext/bitcoin@14.0.0, @magic-ext/conflux@12.0.0, @magic-ext/cosmos@14.0.0, @magic-ext/ed25519@10.0.0, @magic-ext/flow@14.0.0, @magic-ext/gdkms@2.0.0, @magic-ext/harmony@14.0.0, @magic-ext/icon@14.0.0, @magic-ext/near@14.0.0, @magic-ext/oauth@13.0.0, @magic-ext/oidc@2.0.0, @magic-ext/polkadot@14.0.0, @magic-ext/react-native-bare-oauth@14.0.0, @magic-ext/react-native-expo-oauth@14.0.0, @magic-ext/solana@15.0.0, @magic-ext/taquito@11.0.0, @magic-ext/terra@11.0.0, @magic-ext/tezos@14.0.0, @magic-ext/webauthn@13.0.0, @magic-ext/zilliqa@14.0.0, @magic-sdk/commons@15.0.0, @magic-sdk/pnp@13.0.0, @magic-sdk/provider@19.0.0, @magic-sdk/react-native-bare@20.0.0, @magic-sdk/react-native-expo@20.0.0, @magic-sdk/types@16.0.0, magic-sdk@19.0.0`
  - Magic SDK Node version bump [#538](https://github.com/magiclabs/magic-js/pull/538) ([@makrandgupta](https://github.com/makrandgupta))

#### Authors: 1

- Makrand Gupta ([@makrandgupta](https://github.com/makrandgupta))

---

# (Wed Jul 26 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@18.6.0`, `@magic-sdk/types@15.8.0`
  - Deeplinked wallet methods [#594](https://github.com/magiclabs/magic-js/pull/594) ([@Dizigen](https://github.com/Dizigen))

#### 🐛 Bug Fix

- `@magic-ext/auth@1.6.0`
  - Remove React-native entry from @magic-ext/auth Package.json [#595](https://github.com/magiclabs/magic-js/pull/595) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 2

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Mon Jul 24 2023)

#### 🚀 Enhancement

- `@magic-ext/auth@1.5.0`, `@magic-sdk/provider@18.5.0`, `@magic-sdk/react-native-bare@19.5.0`, `@magic-sdk/react-native-expo@19.5.0`, `@magic-sdk/types@15.7.0`, `magic-sdk@18.5.0`
  - Add optional nftEndpoint param [#586](https://github.com/magiclabs/magic-js/pull/586) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@19.5.0`, `@magic-sdk/react-native-expo@19.5.0`
  - Fix Publish GHA Workflow [#593](https://github.com/magiclabs/magic-js/pull/593) ([@Ariflo](https://github.com/Ariflo))
  - Enables WebView Inspection for RN SDKs [#587](https://github.com/magiclabs/magic-js/pull/587) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 2

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Fri Jul 14 2023)

#### 🚀 Enhancement

- `@magic-ext/flow@13.5.0`
  - Update flow dependencies [#581](https://github.com/magiclabs/magic-js/pull/581) ([@octave08](https://github.com/octave08))

#### 🔩 Dependency Updates

- Bump semver from 5.7.1 to 5.7.2 [#575](https://github.com/magiclabs/magic-js/pull/575) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 2

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Tue Jul 11 2023)

#### 🐛 Bug Fix

- `@magic-ext/solana@14.4.2`
  - Minor update to test GH Settings [#580](https://github.com/magiclabs/magic-js/pull/580) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/bitcoin@13.4.2`
  - Minor update to Changelog to test Deployment Settings [#577](https://github.com/magiclabs/magic-js/pull/577) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Tue Jul 11 2023)

#### 🐛 Bug Fix

- Adds merge_group to Canary Workflow [#572](https://github.com/magiclabs/magic-js/pull/572) ([@Ariflo](https://github.com/Ariflo))
- Adds merge_group to Test Workflow [#570](https://github.com/magiclabs/magic-js/pull/570) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/react-native-bare-oauth@13.4.6`, `@magic-ext/react-native-expo-oauth@13.4.7`
  - Fix RN Verison packages [#579](https://github.com/magiclabs/magic-js/pull/579) ([@Ariflo](https://github.com/Ariflo))
  - Fix RN Verison packages [#578](https://github.com/magiclabs/magic-js/pull/578) ([@Ariflo](https://github.com/Ariflo))
  - Update RN OAuth Packages to correct Version [#576](https://github.com/magiclabs/magic-js/pull/576) ([@Ariflo](https://github.com/Ariflo))
  - Fix Version History of RN OAuth Packages [#574](https://github.com/magiclabs/magic-js/pull/574) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/react-native-expo-oauth@13.4.7`
  - Fix RN-Expo-OAuth Version History + Revert Change [#573](https://github.com/magiclabs/magic-js/pull/573) ([@Ariflo](https://github.com/Ariflo))
  - Minor change to test merge queuing [#568](https://github.com/magiclabs/magic-js/pull/568) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/react-native-bare-oauth@13.4.6`
  - Minor change to test merge queuing [#569](https://github.com/magiclabs/magic-js/pull/569) ([@Ariflo](https://github.com/Ariflo))
  - Reverse Previous Merge Commit [#567](https://github.com/magiclabs/magic-js/pull/567) ([@Ariflo](https://github.com/Ariflo))
  - Changelog Update to RN-OAuth ext for testing [#566](https://github.com/magiclabs/magic-js/pull/566) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Fri Jul 07 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@18.4.1`, `@magic-sdk/types@15.6.1`
  - Emit id token on connect - update yarn.lock [#565](https://github.com/magiclabs/magic-js/pull/565) ([@Dizigen](https://github.com/Dizigen))
  - Emit id token on connect [#564](https://github.com/magiclabs/magic-js/pull/564) ([@Dizigen](https://github.com/Dizigen))

#### Authors: 1

- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Fri Jul 07 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@18.4.0`
  - remove ClearKeys() [#562](https://github.com/magiclabs/magic-js/pull/562) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Jul 07 2023)

#### 🚀 Enhancement

- `@magic-ext/flow@13.3.0`
  - Upgrade @onflow/fcl [#563](https://github.com/magiclabs/magic-js/pull/563) ([@octave08](https://github.com/octave08))

#### ⚠️ Pushed to `master`

- `@magic-sdk/provider@18.3.0`
  - Revert ClearKeys() ([@Ethella](https://github.com/Ethella))
  - remove clearKeys ([@Ethella](https://github.com/Ethella))
- `@magic-ext/algorand@13.3.0`, `@magic-ext/aptos@1.3.0`, `@magic-ext/auth@1.3.0`, `@magic-ext/avalanche@13.3.0`, `@magic-ext/bitcoin@13.3.0`, `@magic-ext/conflux@11.3.0`, `@magic-ext/cosmos@13.3.0`, `@magic-ext/ed25519@9.3.0`, `@magic-ext/flow@13.3.0`, `@magic-ext/gdkms@1.3.0`, `@magic-ext/harmony@13.3.0`, `@magic-ext/icon@13.3.0`, `@magic-ext/near@13.3.0`, `@magic-ext/oauth@12.3.0`, `@magic-ext/oidc@1.2.0`, `@magic-ext/polkadot@13.3.0`, `@magic-ext/react-native-bare-oauth@13.3.0`, `@magic-ext/react-native-expo-oauth@13.3.0`, `@magic-ext/solana@14.3.0`, `@magic-ext/taquito@10.3.0`, `@magic-ext/terra@10.3.0`, `@magic-ext/tezos@13.3.0`, `@magic-ext/webauthn@12.3.0`, `@magic-ext/zilliqa@13.3.0`, `@magic-sdk/commons@14.3.0`, `@magic-sdk/pnp@12.3.0`, `@magic-sdk/provider@18.3.0`, `@magic-sdk/react-native-bare@19.3.0`, `@magic-sdk/react-native-expo@19.3.0`, `magic-sdk@18.3.0`
  - Merge remote-tracking branch 'origin/master' ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Jay Hwang ([@octave08](https://github.com/octave08))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Jun 30 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@18.2.1`
  - Revert nft.checkout [#560](https://github.com/magiclabs/magic-js/pull/560) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Fri Jun 23 2023)

#### 🚀 Enhancement

- `@magic-ext/algorand@13.2.0`, `@magic-ext/aptos@1.2.0`, `@magic-ext/auth@1.2.0`, `@magic-ext/avalanche@13.2.0`, `@magic-ext/bitcoin@13.2.0`, `@magic-ext/conflux@11.2.0`, `@magic-ext/cosmos@13.2.0`, `@magic-ext/ed25519@9.2.0`, `@magic-ext/flow@13.2.0`, `@magic-ext/gdkms@1.2.0`, `@magic-ext/harmony@13.2.0`, `@magic-ext/icon@13.2.0`, `@magic-ext/near@13.2.0`, `@magic-ext/oauth@12.2.0`, `@magic-ext/oidc@1.1.0`, `@magic-ext/polkadot@13.2.0`, `@magic-ext/react-native-bare-oauth@13.2.0`, `@magic-ext/react-native-expo-oauth@13.2.0`, `@magic-ext/solana@14.2.0`, `@magic-ext/taquito@10.2.0`, `@magic-ext/terra@10.2.0`, `@magic-ext/tezos@13.2.0`, `@magic-ext/webauthn@12.2.0`, `@magic-ext/zilliqa@13.2.0`, `@magic-sdk/commons@14.2.0`, `@magic-sdk/pnp@12.2.0`, `@magic-sdk/provider@18.2.0`, `@magic-sdk/react-native-bare@19.2.0`, `@magic-sdk/react-native-expo@19.2.0`, `@magic-sdk/types@15.6.0`, `magic-sdk@18.2.0`
  - Auto version bumping [#557](https://github.com/magiclabs/magic-js/pull/557) ([@Ethella](https://github.com/Ethella) [@Ariflo](https://github.com/Ariflo))
- `@magic-ext/algorand@13.2.0`, `@magic-ext/auth@1.2.0`, `@magic-ext/avalanche@13.2.0`, `@magic-ext/bitcoin@13.2.0`, `@magic-ext/conflux@11.2.0`, `@magic-ext/cosmos@13.2.0`, `@magic-ext/ed25519@9.2.0`, `@magic-ext/flow@13.2.0`, `@magic-ext/harmony@13.2.0`, `@magic-ext/icon@13.2.0`, `@magic-ext/near@13.2.0`, `@magic-ext/oauth@12.2.0`, `@magic-ext/oidc@1.1.0`, `@magic-ext/polkadot@13.2.0`, `@magic-ext/react-native-bare-oauth@13.2.0`, `@magic-ext/react-native-expo-oauth@13.2.0`, `@magic-ext/solana@14.2.0`, `@magic-ext/taquito@10.2.0`, `@magic-ext/terra@10.2.0`, `@magic-ext/tezos@13.2.0`, `@magic-ext/webauthn@12.2.0`, `@magic-ext/zilliqa@13.2.0`, `@magic-sdk/commons@14.2.0`, `@magic-sdk/pnp@12.2.0`, `@magic-sdk/provider@18.2.0`, `@magic-sdk/react-native-bare@19.2.0`, `@magic-sdk/react-native-expo@19.2.0`, `@magic-sdk/types@15.6.0`, `magic-sdk@18.2.0`
  - Updates License to Apache 2.0 [#551](https://github.com/magiclabs/magic-js/pull/551) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/provider@18.2.0`, `@magic-sdk/types@15.6.0`
  - Implement view-in-wallet [#548](https://github.com/magiclabs/magic-js/pull/548) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- Remove approval step for canary releases [sc-80045] [#549](https://github.com/magiclabs/magic-js/pull/549) ([@bcleary06](https://github.com/bcleary06))
- Revert Threshold Change [#553](https://github.com/magiclabs/magic-js/pull/553) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oidc@1.1.0`
  - Replace `magic-sdk` w/ `@magic-sdk/commons` for `@magic-ext/oidc` Package [#550](https://github.com/magiclabs/magic-js/pull/550) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/aptos@1.2.0`, `@magic-sdk/commons@14.2.0`, `@magic-sdk/provider@18.2.0`, `@magic-sdk/types@15.6.0`, `magic-sdk@18.2.0`
  - Add typings to package.json export [#517](https://github.com/magiclabs/magic-js/pull/517) ([@octave08](https://github.com/octave08))
- `@magic-sdk/provider@18.2.0`
  - Fix Failing CI [#556](https://github.com/magiclabs/magic-js/pull/556) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/gdkms@1.2.0`
  - Fix typo for gdkms [#555](https://github.com/magiclabs/magic-js/pull/555) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/auth@1.2.0`, `@magic-sdk/provider@18.2.0`
  - Fix CI Tests [#552](https://github.com/magiclabs/magic-js/pull/552) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 4

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- Jay Hwang ([@octave08](https://github.com/octave08))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Jun 23 2023)

#### 🚀 Enhancement

- `@magic-ext/algorand@13.1.1`, `@magic-ext/auth@1.0.1`, `@magic-ext/avalanche@13.0.1`, `@magic-ext/bitcoin@13.0.1`, `@magic-ext/conflux@11.0.1`, `@magic-ext/cosmos@13.0.1`, `@magic-ext/ed25519@9.0.1`, `@magic-ext/flow@13.0.1`, `@magic-ext/harmony@13.0.1`, `@magic-ext/icon@13.0.1`, `@magic-ext/near@13.0.1`, `@magic-ext/oauth@12.0.1`, `@magic-ext/oidc@1.0.2`, `@magic-ext/polkadot@13.0.1`, `@magic-ext/react-native-bare-oauth@13.0.1`, `@magic-ext/react-native-expo-oauth@13.0.2`, `@magic-ext/solana@14.0.1`, `@magic-ext/taquito@10.0.1`, `@magic-ext/terra@10.0.1`, `@magic-ext/tezos@13.0.1`, `@magic-ext/webauthn@12.0.1`, `@magic-ext/zilliqa@13.0.1`, `@magic-sdk/commons@14.0.1`, `@magic-sdk/pnp@12.0.1`, `@magic-sdk/provider@18.0.1`, `@magic-sdk/react-native-bare@19.0.1`, `@magic-sdk/react-native-expo@19.0.2`, `@magic-sdk/types@15.4.1`, `magic-sdk@18.0.1`
  - Updates License to Apache 2.0 [#551](https://github.com/magiclabs/magic-js/pull/551) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/provider@18.0.1`, `@magic-sdk/types@15.4.1`
  - Implement view-in-wallet [#548](https://github.com/magiclabs/magic-js/pull/548) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- Remove approval step for canary releases [sc-80045] [#549](https://github.com/magiclabs/magic-js/pull/549) ([@bcleary06](https://github.com/bcleary06))
- Revert Threshold Change [#553](https://github.com/magiclabs/magic-js/pull/553) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/oidc@1.0.2`
  - Replace `magic-sdk` w/ `@magic-sdk/commons` for `@magic-ext/oidc` Package [#550](https://github.com/magiclabs/magic-js/pull/550) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/aptos@1.0.1`, `@magic-sdk/commons@14.0.1`, `@magic-sdk/provider@18.0.1`, `@magic-sdk/types@15.4.1`, `magic-sdk@18.0.1`
  - Add typings to package.json export [#517](https://github.com/magiclabs/magic-js/pull/517) ([@octave08](https://github.com/octave08))
- `@magic-sdk/provider@18.0.1`
  - Fix Failing CI [#556](https://github.com/magiclabs/magic-js/pull/556) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/gdkms@1.0.1`
  - Fix typo for gdkms [#555](https://github.com/magiclabs/magic-js/pull/555) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/auth@1.0.1`, `@magic-sdk/provider@18.0.1`
  - Fix CI Tests [#552](https://github.com/magiclabs/magic-js/pull/552) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 4

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- Jay Hwang ([@octave08](https://github.com/octave08))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Jun 21 2023)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-expo@19.0.1`
  - Update RN Expo Package README and Peer dependency [#545](https://github.com/magiclabs/magic-js/pull/545) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Tue Jun 20 2023)

#### 💥 Breaking Change

- `@magic-ext/auth@1.0.0`, `@magic-sdk/provider@18.0.0`, `@magic-sdk/react-native-bare@19.0.0`, `@magic-sdk/react-native-expo@19.0.0`
  - Removes Magic link Method [#516](https://github.com/magiclabs/magic-js/pull/516) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Wed Jun 14 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@17.4.0`, `@magic-sdk/types@15.4.0`
  - [FEAT]: adding types for nft checkout [#539](https://github.com/magiclabs/magic-js/pull/539) ([@bengriffin1](https://github.com/bengriffin1) [@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-ext/aptos@0.7.0`
  - Minor changes for AptosExtension [#540](https://github.com/magiclabs/magic-js/pull/540) ([@octave08](https://github.com/octave08))

#### Authors: 2

- Ben Griffin ([@bengriffin1](https://github.com/bengriffin1))
- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Tue Jun 13 2023)

#### 🚀 Enhancement

- `@magic-ext/aptos@0.6.0`
  - Replace magic-sdk to @magic-sdk/provider for rn support [#536](https://github.com/magiclabs/magic-js/pull/536) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-ext/aptos@0.6.0`
  - Minor changes for aptos testing [#534](https://github.com/magiclabs/magic-js/pull/534) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Tue Jun 06 2023)

#### 🚀 Enhancement

- `@magic-ext/aptos@0.5.0`
  - Change MagicAptosWallet design and fix type mismatch issue [#531](https://github.com/magiclabs/magic-js/pull/531) ([@octave08](https://github.com/octave08))
  - Implement MagicAptosWallet [#529](https://github.com/magiclabs/magic-js/pull/529) ([@octave08](https://github.com/octave08))
  - Refactor aptos config [#524](https://github.com/magiclabs/magic-js/pull/524) ([@octave08](https://github.com/octave08))

#### 🐛 Bug Fix

- `@magic-ext/aptos@0.5.0`
  - Add test suites for Aptos and fix minor bugs [#533](https://github.com/magiclabs/magic-js/pull/533) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Fri May 26 2023)

#### 🚀 Enhancement

- `@magic-ext/gdkms@0.2.0`, `@magic-sdk/provider@17.3.0`, `@magic-sdk/types@15.3.0`
  - publish gdkms extension [#525](https://github.com/magiclabs/magic-js/pull/525) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed May 24 2023)

#### 🐛 Bug Fix

- `@magic-sdk/types@15.2.1`
  - Add recovery to DeepLink page [#523](https://github.com/magiclabs/magic-js/pull/523) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Mon May 22 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@17.2.0`, `@magic-sdk/types@15.2.0`
  - Add symmetric encryption api [#520](https://github.com/magiclabs/magic-js/pull/520) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri May 19 2023)

#### 🐛 Bug Fix

- `@magic-sdk/types@15.1.4`
  - Update getMetdata Type [#512](https://github.com/magiclabs/magic-js/pull/512) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu May 18 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@17.1.4`
  - Add conditional for `useInstead` of `loginWithMagicLink` `createDeprecationWarning` call [#518](https://github.com/magiclabs/magic-js/pull/518) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Thu May 18 2023)

#### 🚀 Enhancement

- `@magic-ext/aptos@0.2.0`
  - Add @magic-ext/aptos package [#515](https://github.com/magiclabs/magic-js/pull/515) ([@octave08](https://github.com/octave08))

#### Authors: 1

- Jay Hwang ([@octave08](https://github.com/octave08))

---

# (Thu May 11 2023)

#### 🐛 Bug Fix

- `@magic-sdk/types@15.1.3`
  - [FIX]: updates for Sardines new API spec [#511](https://github.com/magiclabs/magic-js/pull/511) ([@bengriffin1](https://github.com/bengriffin1))
- `@magic-sdk/react-native-expo@18.2.1`
  - update Webview version in README [#510](https://github.com/magiclabs/magic-js/pull/510) ([@am-hernandez](https://github.com/am-hernandez))

#### Authors: 2

- A.M. Hernandez ([@am-hernandez](https://github.com/am-hernandez))
- Ben Griffin ([@bengriffin1](https://github.com/bengriffin1))

---

# (Wed May 10 2023)

#### 🚀 Enhancement

- Update Yarn.lock [#509](https://github.com/magiclabs/magic-js/pull/509) ([@Ariflo](https://github.com/Ariflo))
- `@magic-sdk/react-native-expo@18.2.0`
  - React Native Expo SDK WebView Url Tap Navigate to Device Browser when `open_in_device_browser` is True [#508](https://github.com/magiclabs/magic-js/pull/508) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Tue May 09 2023)

#### 🚀 Enhancement

- `@magic-sdk/react-native-bare@18.2.0`
  - React Native Bare SDK WebView Url Tap Navigate to Device Browser when `open_in_device_browser` is True [#507](https://github.com/magiclabs/magic-js/pull/507) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Tue Apr 25 2023)

#### 🐛 Bug Fix

- update yarn.lock [#503](https://github.com/magiclabs/magic-js/pull/503) ([@Dizigen](https://github.com/Dizigen))
- `magic-sdk@17.1.3`
  - Update logo asset [#505](https://github.com/magiclabs/magic-js/pull/505) ([@Dizigen](https://github.com/Dizigen))
  - Update logo asset [#504](https://github.com/magiclabs/magic-js/pull/504) ([@Dizigen](https://github.com/Dizigen))

#### ⚠️ Pushed to `master`

- Update README.md ([@Dizigen](https://github.com/Dizigen))

#### Authors: 1

- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Tue Apr 25 2023)

#### 🐛 Bug Fix

- `@magic-sdk/commons@13.1.2`, `@magic-sdk/pnp@11.1.2`, `@magic-sdk/provider@17.1.2`, `@magic-sdk/react-native-bare@18.1.2`, `@magic-sdk/react-native-expo@18.1.2`, `@magic-sdk/types@15.1.2`, `magic-sdk@17.1.2`
  - update MIT license to apache [#500](https://github.com/magiclabs/magic-js/pull/500) ([@Dizigen](https://github.com/Dizigen))
- `magic-sdk@17.1.2`
  - Srinjoy/add logo to readme [#501](https://github.com/magiclabs/magic-js/pull/501) ([@srinjoyc](https://github.com/srinjoyc) [@hcote](https://github.com/hcote))
- `@magic-ext/auth@0.2.2`, `@magic-sdk/provider@17.1.2`
  - quick fix passing authorization token in payload [#502](https://github.com/magiclabs/magic-js/pull/502) ([@Ethella](https://github.com/Ethella))

#### Authors: 4

- David He ([@Dizigen](https://github.com/Dizigen))
- Hunter Cote ([@hcote](https://github.com/hcote))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Srinjoy ([@srinjoyc](https://github.com/srinjoyc))

---

# (Fri Apr 21 2023)

#### 🐛 Bug Fix

- `@magic-sdk/types@15.1.1`
  - hotfix export types to index.ts [#499](https://github.com/magiclabs/magic-js/pull/499) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Apr 20 2023)

#### 🚀 Enhancement

- `@magic-ext/auth@0.2.0`, `@magic-sdk/provider@17.1.0`, `@magic-sdk/types@15.1.0`
  - product consolidated SDK + deprecation warnings [#497](https://github.com/magiclabs/magic-js/pull/497) ([@Dizigen](https://github.com/Dizigen))
- `@magic-sdk/provider@17.1.0`, `@magic-sdk/types@15.1.0`
  - Jerryliu sc 75641 lazer request showsettings page mfa [#498](https://github.com/magiclabs/magic-js/pull/498) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- David He ([@Dizigen](https://github.com/Dizigen))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Mon Apr 17 2023)

#### 💥 Breaking Change

- `@magic-sdk/provider@17.0.0`, `@magic-sdk/types@15.0.0`
  - 3pw upgrades for metamask and coinbase [#496](https://github.com/magiclabs/magic-js/pull/496) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Tue Apr 11 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@16.2.0`, `@magic-sdk/types@14.2.0`
  - Jerryliu sc 74225 custom auth extension in magic js [#492](https://github.com/magiclabs/magic-js/pull/492) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Apr 07 2023)

#### 🚀 Enhancement

- `@magic-sdk/react-native-bare@17.2.0`, `@magic-sdk/react-native-expo@17.2.0`
  - Remove Beta Warning from RN packages [#491](https://github.com/magiclabs/magic-js/pull/491) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- Remove magic-connect extension [#493](https://github.com/magiclabs/magic-js/pull/493) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Apr 04 2023)

#### 🚀 Enhancement

- `@magic-sdk/types@14.1.0`
  - Adds `MAGIC_MG_BOX_SEND_RECEIPT` to `MagicIncomingWindowMessage` [#490](https://github.com/magiclabs/magic-js/pull/490) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- feat: [sc-73967] Auto publish canary version for Magic SDK [#478](https://github.com/magiclabs/magic-js/pull/478) ([@bcleary06](https://github.com/bcleary06))

#### Authors: 2

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Brian Cleary ([@bcleary06](https://github.com/bcleary06))

---

# (Mon Apr 03 2023)

#### 🐛 Bug Fix

- `@magic-ext/flow@11.0.2`
  - Calling magic flow authorization throws error [sc-74792] [#489](https://github.com/magiclabs/magic-js/pull/489) ([@bcleary06](https://github.com/bcleary06))

#### Authors: 1

- Brian Cleary ([@bcleary06](https://github.com/bcleary06))

---

# (Fri Mar 31 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@16.0.1`
  - manually update types version in provider package [#488](https://github.com/magiclabs/magic-js/pull/488) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Mar 31 2023)

#### 💥 Breaking Change

- `@magic-sdk/provider@16.0.0`, `@magic-sdk/types@14.0.0`
  - Jerryliu sc 74424 email otp login invalid email otp event [#487](https://github.com/magiclabs/magic-js/pull/487) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Mar 29 2023)

#### 🚀 Enhancement

- `@magic-sdk/types@13.1.0`
  - Adds `MagicBoxHeartBeat` to MagicPayloadMethod [#486](https://github.com/magiclabs/magic-js/pull/486) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Mon Mar 27 2023)

#### 💥 Breaking Change

- `@magic-sdk/provider@15.0.0`, `@magic-sdk/types@13.0.0`
  - Revert "move third party wallet connections to sdk (#473)" [#480](https://github.com/magiclabs/magic-js/pull/480) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Fri Mar 24 2023)

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@15.0.1`
  - `@react-native-community/async-storage` => `@react-native-async-storage/async-storage` in RN Bare Package [#479](https://github.com/magiclabs/magic-js/pull/479) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Fri Mar 24 2023)

#### 💥 Breaking Change

- `@magic-sdk/provider@14.0.0`, `@magic-sdk/types@12.0.0`
  - move third party wallet connections to sdk [#473](https://github.com/magiclabs/magic-js/pull/473) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Tue Mar 21 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@13.6.2`, `@magic-sdk/types@11.6.2`
  - feat: [sc-71135] Add purchase SDK method [#455](https://github.com/magiclabs/magic-js/pull/455) ([@bcleary06](https://github.com/bcleary06) [@hcote](https://github.com/hcote))
  - add nft airdrop method [#452](https://github.com/magiclabs/magic-js/pull/452) ([@hcote](https://github.com/hcote))

#### Authors: 2

- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Mon Mar 20 2023)

#### 🐛 Bug Fix

- `@magic-sdk/provider@13.6.1`, `@magic-sdk/types@11.6.1`
  - Sc 68969 immutable stark error [#477](https://github.com/magiclabs/magic-js/pull/477) ([@mattupham](https://github.com/mattupham))

#### Authors: 1

- Matt Upham ([@mattupham](https://github.com/mattupham))

---

# (Tue Mar 07 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@13.6.0`, `@magic-sdk/types@11.6.0`
  - Updated events to properly send otp [#469](https://github.com/magiclabs/magic-js/pull/469) ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

#### Authors: 1

- Mushfi Chowdhury ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

---

# (Mon Mar 06 2023)

#### 🚀 Enhancement

- `@magic-ext/flow@8.6.0`
  - flow getAccount and pass cadence in [#466](https://github.com/magiclabs/magic-js/pull/466) ([@harryEth](https://github.com/harryEth))

#### Authors: 1

- [@harryEth](https://github.com/harryEth)

---

# (Tue Feb 28 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@13.5.0`, `@magic-sdk/types@11.5.0`
  - LoginWithEmailOtp Whitelabeling [#414](https://github.com/magiclabs/magic-js/pull/414) ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

#### Authors: 1

- Mushfi Chowdhury ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

---

# (Mon Feb 27 2023)

#### 🐛 Bug Fix

- `magic-sdk@13.4.1`
  - removed 'authentication' from titles on readme [#464](https://github.com/magiclabs/magic-js/pull/464) ([@srinjoyc](https://github.com/srinjoyc))

#### Authors: 1

- Srinjoy ([@srinjoyc](https://github.com/srinjoyc))

---

# (Tue Feb 21 2023)

#### 🚀 Enhancement

- * Update yarn.lock [#461](https://github.com/magiclabs/magic-js/pull/461) ([@Ethella](https://github.com/Ethella))
- `@magic-sdk/provider@13.4.0`, `@magic-sdk/types@11.4.0`
  - * Add recoverAccount api [#458](https://github.com/magiclabs/magic-js/pull/458) ([@Ethella](https://github.com/Ethella))

#### 🐛 Bug Fix

- Update LICENSE [#459](https://github.com/magiclabs/magic-js/pull/459) ([@srinjoyc](https://github.com/srinjoyc))

#### Authors: 2

- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Srinjoy ([@srinjoyc](https://github.com/srinjoyc))

---

# (Fri Feb 17 2023)

#### 🐛 Bug Fix

- `magic-sdk@13.3.1`
  - updated readme with new description and quickstart code sample [#460](https://github.com/magiclabs/magic-js/pull/460) ([@srinjoyc](https://github.com/srinjoyc))

#### Authors: 1

- [@srinjoyc](https://github.com/srinjoyc)

---

# (Fri Feb 17 2023)

#### 🚀 Enhancement

- `@magic-ext/react-native-expo-oauth@8.4.0`
  - Udpates `expo-web-browser` to the latest for `@magic-ext/react-native-expo-oauth` [#457](https://github.com/magiclabs/magic-js/pull/457) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Wed Feb 15 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@13.3.0`, `@magic-sdk/types@11.3.0`
  - Update Package versions [#454](https://github.com/magiclabs/magic-js/pull/454) ([@Ariflo](https://github.com/Ariflo))
  - Add updatePhoneNumber sdk method [#450](https://github.com/magiclabs/magic-js/pull/450) ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

#### 🐛 Bug Fix

- Updates PR Template warning about one label [#453](https://github.com/magiclabs/magic-js/pull/453) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 2

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Mushfi Chowdhury ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

---

# (Tue Feb 14 2023)

#### 🐛 Bug Fix

- `@magic-ext/bitcoin@8.2.1`
  - Permit React Native SDK to Utlize Bitcoin extension [#451](https://github.com/magiclabs/magic-js/pull/451) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Thu Feb 09 2023)

#### 🚀 Enhancement

- `@magic-sdk/provider@13.2.0`, `@magic-sdk/types@11.2.0`
  - move connect methods to wallet module under magic-sdk [#446](https://github.com/magiclabs/magic-js/pull/446) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Wed Jan 25 2023)

#### 🚀 Enhancement

- `@magic-ext/connect@6.2.0`, `@magic-sdk/react-native-bare@14.1.0`, `@magic-sdk/react-native-expo@14.1.0`
  - Bump Version of @magic-sdk/connect to 6.2.0, Again [#441](https://github.com/magiclabs/magic-js/pull/441) ([@Ariflo](https://github.com/Ariflo))
- `@magic-ext/connect@6.2.0`
  - Bump Version of `@magic-sdk/connect` to 6.2.0 [#438](https://github.com/magiclabs/magic-js/pull/438) ([@Ariflo](https://github.com/Ariflo))
  - Permit React Native entry to Magic Connect Extension [#433](https://github.com/magiclabs/magic-js/pull/433) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- `@magic-sdk/react-native-bare@14.1.0`, `@magic-sdk/react-native-expo@14.1.0`
  - Bumps `react-native-webview` peer dependency Requirement to `>=11.0.0` [#440](https://github.com/magiclabs/magic-js/pull/440) ([@Ariflo](https://github.com/Ariflo))
  - Prevents Relayer from Overriding Status Bar Color [#436](https://github.com/magiclabs/magic-js/pull/436) ([@Ariflo](https://github.com/Ariflo))

#### 📝 Documentation

- `@magic-sdk/react-native-bare@14.1.0`, `@magic-sdk/react-native-expo@14.1.0`
  - Add link to RN Demo Apps to READMEs [#435](https://github.com/magiclabs/magic-js/pull/435) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Thu Jan 19 2023)

#### 💥 Breaking Change

- `@magic-sdk/react-native-bare@14.0.0`, `@magic-sdk/react-native-expo@14.0.0`
  - Replaces WebView View wrapper with SafeAreaView [#431](https://github.com/magiclabs/magic-js/pull/431) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Wed Jan 18 2023)

#### 🐛 Bug Fix

- [CHORE] Clean up magic-js Deployment Stages [#429](https://github.com/magiclabs/magic-js/pull/429) ([@kgrubb](https://github.com/kgrubb))
- `@magic-ext/react-native-bare-oauth@7.1.1`, `@magic-sdk/react-native-bare@13.1.1`, `@magic-sdk/react-native-expo@13.1.1`
  - Adds react-native-inappbrowser-reborn as peer to Bare RN OAuth [#432](https://github.com/magiclabs/magic-js/pull/432) ([@Ariflo](https://github.com/Ariflo))

#### 🔩 Dependency Updates

- Bump qs from 6.5.2 to 6.5.3 [#400](https://github.com/magiclabs/magic-js/pull/400) ([@dependabot[bot]](https://github.com/dependabot[bot]))
- Bump decode-uri-component from 0.2.0 to 0.2.2 [#399](https://github.com/magiclabs/magic-js/pull/399) ([@dependabot[bot]](https://github.com/dependabot[bot]))

#### Authors: 3

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Keli (Madison) Grubb ([@kgrubb](https://github.com/kgrubb))

---

# (Fri Jan 06 2023)

#### 🚀 Enhancement

- `@magic-ext/oauth@7.1.0`, `@magic-ext/react-native-bare-oauth@7.1.0`, `@magic-ext/react-native-expo-oauth@7.1.0`, `@magic-sdk/commons@9.1.0`, `@magic-sdk/provider@13.1.0`, `@magic-sdk/react-native-bare@13.1.0`, `@magic-sdk/react-native-expo@13.1.0`, `@magic-sdk/types@11.1.0`
  - Bare React Native / Expo React Native Package Split [#412](https://github.com/magiclabs/magic-js/pull/412) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/Ariflo))

---

# (Thu Jan 05 2023)

#### 💥 Breaking Change

- `@magic-sdk/commons@9.0.0`, `@magic-sdk/provider@13.0.0`, `@magic-sdk/types@11.0.0`
  - Update Commons/Provider/Types Packages + Workflow [#427](https://github.com/magiclabs/magic-js/pull/427) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- [CHORE] extract build output files to packages directory [#426](https://github.com/magiclabs/magic-js/pull/426) ([@kgrubb](https://github.com/kgrubb) [@Ethella](https://github.com/Ethella))

#### Authors: 3

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Keli (Madison) Grubb ([@kgrubb](https://github.com/kgrubb))

---

# (Thu Jan 05 2023)

#### 💥 Breaking Change

- `@magic-sdk/provider@12.0.0`
  - Trigger CI Job to bump @magic-sdk/provider version [#417](https://github.com/magiclabs/magic-js/pull/417) ([@Ariflo](https://github.com/Ariflo))

#### 🐛 Bug Fix

- [CHORE ]add install step in publish stage. [#425](https://github.com/magiclabs/magic-js/pull/425) ([@kgrubb](https://github.com/kgrubb))
- [CHORE] Resolve shipit release issue [#424](https://github.com/magiclabs/magic-js/pull/424) ([@Ariflo](https://github.com/Ariflo) [@kgrubb](https://github.com/kgrubb))
- feat: [sc-68022] Fix github action  publishing process in magic-js [#420](https://github.com/magiclabs/magic-js/pull/420) ([@Ethella](https://github.com/Ethella))
- Update Yarn.lock file [#418](https://github.com/magiclabs/magic-js/pull/418) ([@Ariflo](https://github.com/Ariflo))
- [CHORE] Add gh_token env var to auto version step [#416](https://github.com/magiclabs/magic-js/pull/416) ([@kgrubb](https://github.com/kgrubb))
- `@magic-ext/oauth@6.0.0`, `@magic-ext/react-native-oauth@6.0.0`, `@magic-sdk/react-native@13.0.0`
  - Fix ESLint Issues [#419](https://github.com/magiclabs/magic-js/pull/419) ([@Ariflo](https://github.com/Ariflo))

#### Authors: 3

- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Keli (Madison) Grubb ([@kgrubb](https://github.com/kgrubb))

---

# (Wed Jan 04 2023)

#### 🐛 Bug Fix

- `@magic-ext/oidc@1.0.1`
  - add oidc support [#349](https://github.com/magiclabs/magic-js/pull/349) ([@dgerrellsMagic](https://github.com/dgerrellsMagic))
- `@magic-ext/algorand@6.0.1`
  - add github actions for testing and publishing packages [#409](https://github.com/magiclabs/magic-js/pull/409) ([@kgrubb](https://github.com/kgrubb))

#### ⚠️ Pushed to `master`

- make error output explicit in version publishing ([@kgrubb](https://github.com/kgrubb))
- * Add GH_TOKEN env ([@Ethella](https://github.com/Ethella))

#### Authors: 3

- [@dgerrellsMagic](https://github.com/dgerrellsMagic)
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Keli (Madison) Grubb ([@kgrubb](https://github.com/kgrubb))

---

# (Tue Dec 20 2022)

#### 💥 Breaking Change

- `@magic-ext/solana@7.0.0`
  - Deprecate sendAndConfirmTransaction for @magic-ext/solana [#402](https://github.com/magiclabs/magic-js/pull/402) (justin@magic.link)

#### 🚀 Enhancement

- `@magic-sdk/provider@11.0.0`
  - Updating SDK version [#393](https://github.com/magiclabs/magic-js/pull/393) ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))
- `@magic-ext/connect@4.0.0`
  - add getWalletInfo method [#352](https://github.com/magiclabs/magic-js/pull/352) ([@hcote](https://github.com/hcote))

#### 🐛 Bug Fix

- `@magic-sdk/provider@11.0.0`, `@magic-sdk/types@10.0.0`
  - Mushfichowdhury sc 61149 implement event emitting in magic sdk [#390](https://github.com/magiclabs/magic-js/pull/390) ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))
- `@magic-ext/react-native-oauth@5.0.0`, `@magic-sdk/react-native@12.0.0`
  - Adds more Context about Expo dependency in `@magic-ext/react-native-oauth` to README [#386](https://github.com/magiclabs/magic-js/pull/386) ([@Ariflo](https://github.com/Ariflo))

#### ⚠️ Pushed to `master`

- `@magic-ext/react-native-oauth@5.0.0`
  - Add bundleId to the OAuth query ([@Ethella](https://github.com/Ethella))

#### 📝 Documentation

- `@magic-sdk/react-native@12.0.0`
  - Adds advice for fixing symlink error in RN projects inside of Monorepos to README [#395](https://github.com/magiclabs/magic-js/pull/395) ([@Ariflo](https://github.com/Ariflo))

#### 🔩 Dependency Updates

- Bump minimatch from 3.0.4 to 3.1.2 [#387](https://github.com/magiclabs/magic-js/pull/387) ([@dependabot[bot]](https://github.com/dependabot[bot]) [@Ethella](https://github.com/Ethella))

#### Authors: 6

- [@dependabot[bot]](https://github.com/dependabot[bot])
- Arian Flores ([@Ariflo](https://github.com/Ariflo))
- Hunter Cote ([@hcote](https://github.com/hcote))
- Jerry Liu ([@Ethella](https://github.com/Ethella))
- Justin Herrera ([@justinnout](https://github.com/justinnout))
- Mushfi Chowdhury ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

---

# (Tuesday Nov 22 2022)

#### ➕ Version Bump

- `@magic-sdk@10.1.0`
	- Added Bidirectional RPC Event Support

#### Authors: 1

- Mushfi Chowdhury ([@mushfichowdhury-magic](https://github.com/mushfichowdhury-magic))

---

# (Tues Nov 15 2022)

#### ➕ Version Bump

- `@magic-sdk@10.0.0`
	- Version bump, no major updates

#### Authors: 1

- Arian Flores ([@Ariflo](https://github.com/ariflo))

---

# (Wed Sep 28 2022)

#### 💥 Breaking Change

- `@magic-sdk/types@9.0.0`
  - drop legacy testnet support [#364](https://github.com/magiclabs/magic-js/pull/364) ([@harryEth](https://github.com/harryEth))

#### Authors: 1

- [@harryEth](https://github.com/harryEth)

---

# (Tue Sep 27 2022)

#### 🚀 Enhancement

- `@magic-sdk/types@8.1.0`
  - Harryxue sc 61854 m2 magic sdk support goerli testnet and release [#362](https://github.com/magiclabs/magic-js/pull/362) ([@harryEth](https://github.com/harryEth))

#### Authors: 1

- [@harryEth](https://github.com/harryEth)

---

# (Fri Sep 09 2022)

#### 🐛 Bug Fix

- `@magic-sdk/react-native@10.0.1`
  - Add RN TypedArray stringify conversion logic [#357](https://github.com/magiclabs/magic-js/pull/357) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Sep 01 2022)

#### 🐛 Bug Fix

- `@magic-ext/connect@2.0.2`
  - add options param to requestUserInfo [#342](https://github.com/magiclabs/magic-js/pull/342) ([@bcleary06](https://github.com/bcleary06))
- `@magic-ext/ed25519@0.0.2`
  - add @magic-ext/ed25519 [#346](https://github.com/magiclabs/magic-js/pull/346) ([@hcote](https://github.com/hcote) [@bcleary06](https://github.com/bcleary06))

#### Authors: 2

- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Wed Aug 10 2022)

#### 🚀 Enhancement

- `@magic-ext/react-native-oauth@3.1.0`
  - bump web-expo-browser version [#345](https://github.com/magiclabs/magic-js/pull/345) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Fri Aug 05 2022)

#### 💥 Breaking Change

- `@magic-ext/connect@2.0.0`
  - initial commit for Connect Extenstion [#316](https://github.com/magiclabs/magic-js/pull/316) ([@bcleary06](https://github.com/bcleary06))
- `@magic-sdk/provider@9.0.0`, `@magic-sdk/react-native@10.0.0`, `@magic-sdk/types@8.0.0`
  - Revert "Revert "Enable bundle Id in Expo"" [#338](https://github.com/magiclabs/magic-js/pull/338) ([@Ethella](https://github.com/Ethella))
  - Enable bundle Id in Expo [#335](https://github.com/magiclabs/magic-js/pull/335) ([@Ethella](https://github.com/Ethella))

#### 🚀 Enhancement

- `@magic-ext/solana@5.0.0`
  - add signMessage for solana extension [#336](https://github.com/magiclabs/magic-js/pull/336) ([@hcote](https://github.com/hcote))

#### 🐛 Bug Fix

- `@magic-sdk/provider@9.0.0`, `@magic-sdk/react-native@10.0.0`, `@magic-sdk/types@8.0.0`
  - Update Readme and manual version bump for releases [#339](https://github.com/magiclabs/magic-js/pull/339) ([@Ethella](https://github.com/Ethella))
  - Revert "Enable bundle Id in Expo" [#337](https://github.com/magiclabs/magic-js/pull/337) ([@Ethella](https://github.com/Ethella))
- `@magic-ext/connect@2.0.0`
  - update copy [#319](https://github.com/magiclabs/magic-js/pull/319) ([@bcleary06](https://github.com/bcleary06))

#### Authors: 3

- Brian Cleary ([@bcleary06](https://github.com/bcleary06))
- Hunter Cote ([@hcote](https://github.com/hcote))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Jun 29 2022)

#### 🐛 Bug Fix

- `@magic-ext/conflux@1.1.2`
  - update conflux constructor [#328](https://github.com/magiclabs/magic-js/pull/328) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Wed Apr 20 2022)

#### 🐛 Bug Fix

- `@magic-sdk/provider@8.1.1`, `@magic-sdk/types@7.1.1`
  - [Chore]: added `loginWithEmailOTP` method [#302](https://github.com/magiclabs/magic-js/pull/302) ([@adenekan41](https://github.com/adenekan41))

#### Authors: 1

- Adenekan Wonderful ([@adenekan41](https://github.com/adenekan41))

---

# (Tue Apr 12 2022)

#### 🚀 Enhancement

- `@magic-ext/taquito@0.2.0`
  - Update package.json [#307](https://github.com/magiclabs/magic-js/pull/307) ([@harryEth](https://github.com/harryEth))
  - taquito support [#306](https://github.com/magiclabs/magic-js/pull/306) ([@harryEth](https://github.com/harryEth))

#### Authors: 1

- [@harryEth](https://github.com/harryEth)

---

# (Fri Apr 08 2022)

#### 🚀 Enhancement

- `@magic-ext/terra@0.1.0`
  - terra support [#304](https://github.com/magiclabs/magic-js/pull/304) ([@harryEth](https://github.com/harryEth))
- `@magic-ext/cosmos@3.2.0`
  - Add cosmos change address function [#299](https://github.com/magiclabs/magic-js/pull/299) ([@harryEth](https://github.com/harryEth))

#### 🐛 Bug Fix

- add config to resolve an issue withauto/lerna inoperablitiy for npm n… [#303](https://github.com/magiclabs/magic-js/pull/303) ([@Ethella](https://github.com/Ethella))

#### Authors: 2

- [@harryEth](https://github.com/harryEth)
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Mon Mar 07 2022)

#### 🚀 Enhancement

- `@magic-ext/flow@3.1.0`
  - Add flow domain tag feature support [#293](https://github.com/magiclabs/magic-js/pull/293) ([@harryEth](https://github.com/harryEth))
- `@magic-ext/algorand@3.1.0`
  - Add `signGroupTransactionV2` for Algorand [#260](https://github.com/magiclabs/magic-js/pull/260) (harry [@smithki](https://github.com/smithki) [@harryEth](https://github.com/harryEth))

#### 🏠 Internal

- Add documentation about Magic JS's build system [#274](https://github.com/magiclabs/magic-js/pull/274) ([@smithki](https://github.com/smithki))
- `@magic-ext/algorand@3.1.0`, `@magic-ext/harmony@3.1.0`, `@magic-ext/oauth@2.1.0`, `@magic-ext/polkadot@3.1.0`, `@magic-ext/tezos@3.1.0`, `@magic-ext/zilliqa@3.1.0`, `@magic-sdk/commons@4.1.0`, `@magic-sdk/pnp@2.1.0`, `@magic-sdk/provider@8.1.0`, `@magic-sdk/react-native@8.2.0`, `@magic-sdk/types@7.1.0`, `magic-sdk@8.1.0`
  - Internal documentation updates (`BUILD_SYSTEM.md`) [#283](https://github.com/magiclabs/magic-js/pull/283) ([@smithki](https://github.com/smithki))

#### Authors: 3

- [@harryEth](https://github.com/harryEth)
- harry (harry)
- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Mon Jan 31 2022)

#### 🚀 Enhancement

- `@magic-sdk/react-native@8.1.0`
  - Add special parsing logic to handle typed array in payload [#275](https://github.com/magiclabs/magic-js/pull/275) ([@Ethella](https://github.com/Ethella))

#### 🏠 Internal

- Add 'dev' script [#271](https://github.com/magiclabs/magic-js/pull/271) ([@smithki](https://github.com/smithki))

#### Authors: 2

- Ian K Smith ([@smithki](https://github.com/smithki))
- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue Jan 25 2022)

#### 🐛 Bug Fix

- `@magic-ext/algorand@3.0.1`, `@magic-ext/avalanche@3.0.1`, `@magic-ext/bitcoin@3.0.1`, `@magic-ext/cosmos@3.0.1`, `@magic-ext/flow@3.0.1`, `@magic-ext/harmony@3.0.1`, `@magic-ext/icon@3.0.1`, `@magic-ext/near@3.0.1`, `@magic-ext/oauth@2.0.1`, `@magic-ext/polkadot@3.0.1`, `@magic-ext/solana@4.0.1`, `@magic-ext/tezos@3.0.1`, `@magic-ext/webauthn@2.0.1`, `@magic-ext/zilliqa@3.0.1`, `magic-sdk@8.0.1`
  - Fix CDN build targets [#270](https://github.com/magiclabs/magic-js/pull/270) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Jan 25 2022)

#### 💥 Breaking Change

- `@magic-ext/algorand@3.0.0`, `@magic-ext/avalanche@3.0.0`, `@magic-ext/bitcoin@3.0.0`, `@magic-ext/conflux@1.0.0`, `@magic-ext/cosmos@3.0.0`, `@magic-ext/flow@3.0.0`, `@magic-ext/harmony@3.0.0`, `@magic-ext/icon@3.0.0`, `@magic-ext/near@3.0.0`, `@magic-ext/oauth@2.0.0`, `@magic-ext/polkadot@3.0.0`, `@magic-ext/react-native-oauth@2.0.0`, `@magic-ext/solana@4.0.0`, `@magic-ext/tezos@3.0.0`, `@magic-ext/webauthn@2.0.0`, `@magic-ext/zilliqa@3.0.0`, `@magic-sdk/commons@4.0.0`, `@magic-sdk/pnp@2.0.0`, `@magic-sdk/provider@8.0.0`, `@magic-sdk/react-native@8.0.0`, `@magic-sdk/types@7.0.0`, `magic-sdk@8.0.0`
  - Switch from `microbundle` to `esbuild` [#220](https://github.com/magiclabs/magic-js/pull/220) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Mon Jan 24 2022)

#### 🐛 Bug Fix

- `@magic-ext/solana@3.0.1`
  - Fixing solana react native [#266](https://github.com/magiclabs/magic-js/pull/266) ([@bmeeder22](https://github.com/bmeeder22) [@smithki](https://github.com/smithki))
- `@magic-ext/conflux@0.1.1`
  - magic-conflux extension [#263](https://github.com/magiclabs/magic-js/pull/263) ([@hcote](https://github.com/hcote))

#### 🏠 Internal

- Update CI to build forked branches without ENV vars [#267](https://github.com/magiclabs/magic-js/pull/267) ([@smithki](https://github.com/smithki))

#### Authors: 3

- Ben Meeder ([@bmeeder22](https://github.com/bmeeder22))
- Hunter Cote ([@hcote](https://github.com/hcote))
- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Dec 14 2021)

#### 💥 Breaking Change

- `@magic-sdk/types@6.0.0`, `magic-sdk@7.0.0`
  - Deprecate test API key [#252](https://github.com/magiclabs/magic-js/pull/252) (harry [@harryEth](https://github.com/harryEth))

#### Authors: 2

- [@harryEth](https://github.com/harryEth)
- harry (harry)

---

# (Fri Dec 10 2021)

#### 💥 Breaking Change

- `@magic-ext/algorand@1.0.0`, `@magic-ext/flow@1.0.0`, `@magic-ext/icon@1.0.0`, `@magic-ext/near@1.0.0`, `@magic-ext/polkadot@1.0.0`, `@magic-ext/tezos@1.0.0`
  - Jerryliu sc 44386 migrate web3 related magic ext repos to magic part 2 [#251](https://github.com/magiclabs/magic-js/pull/251) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Thu Dec 09 2021)

#### 💥 Breaking Change

- `@magic-ext/avalanche@1.0.0`, `@magic-ext/cosmos@1.0.0`, `@magic-ext/harmony@1.0.0`, `@magic-ext/solana@2.0.0`, `@magic-ext/zilliqa@1.0.0`
  - Jerryliu sc 44386 migrate web3 related magic ext repos to magic (PART 1) [#248](https://github.com/magiclabs/magic-js/pull/248) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Wed Nov 10 2021)

#### 🐛 Bug Fix

- `@magic-ext/oauth@0.11.2`
  - move crypto-js to devDependencies to fix bundling error [#242](https://github.com/magiclabs/magic-js/pull/242) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Mon Nov 08 2021)

#### 🚀 Enhancement

- `@magic-sdk/pnp@0.6.0`
  - Add parameters for ToS and privacy links to `@magic-sdk/pnp` [#240](https://github.com/magiclabs/magic-js/pull/240) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Mon Nov 08 2021)

#### 🐛 Bug Fix

- `@magic-sdk/provider@6.2.1`
  - Remove 'semver' re-export from '@magic-sdk/provider' utils [#237](https://github.com/magiclabs/magic-js/pull/237) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Fri Oct 29 2021)

#### 🚀 Enhancement

- `@magic-sdk/pnp@0.5.0`
  - Add support for `data-locale` parameter in `@magic-sdk/pnp` [#234](https://github.com/magiclabs/magic-js/pull/234) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Wed Oct 27 2021)

#### 💥 Breaking Change

- `@magic-ext/bitcoin@1.0.0`
  - add bitcoin extension for web and react native [#233](https://github.com/magiclabs/magic-js/pull/233) ([@hcote](https://github.com/hcote))

#### Authors: 1

- Hunter Cote ([@hcote](https://github.com/hcote))

---

# (Fri Oct 22 2021)

#### 🚀 Enhancement

- `@magic-sdk/pnp@0.4.0`, `@magic-sdk/provider@6.2.0`, `@magic-sdk/types@5.2.0`
  - Add `UserModule#settings` endpoint [#231](https://github.com/magiclabs/magic-js/pull/231) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Thu Oct 21 2021)

#### 🐛 Bug Fix

- `@magic-ext/oauth@0.10.4`, `@magic-ext/react-native-oauth@0.5.4`, `@magic-ext/webauthn@0.2.4`, `@magic-sdk/commons@2.1.4`, `@magic-sdk/provider@6.1.4`, `@magic-sdk/react-native@6.1.4`, `@magic-sdk/types@5.1.4`, `magic-sdk@6.1.4`
  - Revert to `.js` extension for ES module builds targeting webpack/CRA [#232](https://github.com/magiclabs/magic-js/pull/232) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Wed Oct 20 2021)

#### ⚠️ Pushed to `master`

- Update yarn.lock ([@smithki](https://github.com/smithki))
- `@magic-sdk/commons@2.1.3`, `@magic-sdk/provider@6.1.3`, `@magic-sdk/react-native@6.1.3`, `@magic-sdk/types@5.1.3`, `magic-sdk@6.1.3`
  - Fix dist files glob in package.json ([@smithki](https://github.com/smithki))
- `@magic-ext/oauth@0.10.3`, `@magic-ext/react-native-oauth@0.5.3`, `@magic-ext/webauthn@0.2.3`, `@magic-sdk/commons@2.1.3`, `@magic-sdk/pnp@0.3.2`, `@magic-sdk/provider@6.1.3`, `@magic-sdk/react-native@6.1.3`, `@magic-sdk/types@5.1.3`, `magic-sdk@6.1.3`
  - Merge branch 'master' of github.com:magiclabs/magic-js ([@smithki](https://github.com/smithki))
  - Force re-publish ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Wed Oct 20 2021)

#### 🐛 Bug Fix

- `@magic-ext/oauth@0.10.2`, `@magic-ext/react-native-oauth@0.5.2`, `@magic-ext/webauthn@0.2.2`, `@magic-sdk/commons@2.1.2`, `@magic-sdk/provider@6.1.2`, `@magic-sdk/react-native@6.1.2`, `@magic-sdk/types@5.1.2`, `magic-sdk@6.1.2`
  - Use '.mjs' extension for ESM build files [#230](https://github.com/magiclabs/magic-js/pull/230) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Wed Oct 20 2021)

#### 🚀 Enhancement

- `@magic-sdk/pnp@0.3.0`
  - [HOLD MERGE] Enable opinionated "Plug & Play" implementation approach for web [#221](https://github.com/magiclabs/magic-js/pull/221) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Oct 19 2021)

#### 🐛 Bug Fix

- `@magic-sdk/provider@6.1.1`
  - Fix bug with `d.generateKey is undefined` build bug [#228](https://github.com/magiclabs/magic-js/pull/228) ([@dgerrellsMagic](https://github.com/dgerrellsMagic))
- `@magic-sdk/types@5.1.1`
  - add typing for metadata phone number [#225](https://github.com/magiclabs/magic-js/pull/225) ([@dgerrellsMagic](https://github.com/dgerrellsMagic))

#### Authors: 1

- [@dgerrellsMagic](https://github.com/dgerrellsMagic)

---

# (Fri Oct 01 2021)

#### 🚀 Enhancement

- `@magic-sdk/provider@6.1.0`, `@magic-sdk/types@5.1.0`
  - Enable SMS login [#223](https://github.com/magiclabs/magic-js/pull/223) ([@dgerrellsMagic](https://github.com/dgerrellsMagic))

#### Authors: 1

- [@dgerrellsMagic](https://github.com/dgerrellsMagic)

---

# (Thu Sep 23 2021)

#### 🐛 Bug Fix

- `magic-sdk@6.0.7`
  - Change 'externals' and 'global' condition in magic-sdk > CDN build [#219](https://github.com/magiclabs/magic-js/pull/219) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Thu Sep 23 2021)

#### 🐛 Bug Fix

- `@magic-ext/oauth@0.9.1`, `@magic-ext/react-native-oauth@0.4.1`, `@magic-ext/webauthn@0.1.1`, `@magic-sdk/commons@2.0.6`, `@magic-sdk/provider@6.0.6`, `@magic-sdk/react-native@6.0.6`, `@magic-sdk/types@5.0.3`, `magic-sdk@6.0.6`
  - Port `@magic-ext/oauth`, `@magic-ext/react-native-oauth`, `@magic-ext/webauthn` extensions to Magic SDK monorepo [#218](https://github.com/magiclabs/magic-js/pull/218) ([@smithki](https://github.com/smithki))
- `@magic-sdk/commons@2.0.6`, `@magic-sdk/provider@6.0.6`, `@magic-sdk/react-native@6.0.6`, `@magic-sdk/types@5.0.3`, `magic-sdk@6.0.6`
  - Add `@magic-sdk/pnp` package for out-of-the-box login page UIs [#217](https://github.com/magiclabs/magic-js/pull/217) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Fri Sep 17 2021)

#### 🐛 Bug Fix

- `@magic-sdk/provider@6.0.5`, `magic-sdk@6.0.5`
  - Fix `regeneratorRuntime` is not defined in `@magic-sdk/provider` [#215](https://github.com/magiclabs/magic-js/pull/215) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Fri Sep 17 2021)

#### 🐛 Bug Fix

- `@magic-sdk/commons@2.0.4`, `@magic-sdk/provider@6.0.4`, `@magic-sdk/types@5.0.2`, `magic-sdk@6.0.4`
  - Fix CJS-dependent entry-points using the 'exports' field in package.json [#214](https://github.com/magiclabs/magic-js/pull/214) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Thu Sep 16 2021)

#### 🐛 Bug Fix

- `@magic-sdk/provider@6.0.3`, `magic-sdk@6.0.3`
  - Enable `skipLibCheck: false` to work with Magic SDK + TypeScript projects [#212](https://github.com/magiclabs/magic-js/pull/212) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Sep 14 2021)

#### 🐛 Bug Fix

- `@magic-sdk/commons@2.0.2`, `@magic-sdk/provider@6.0.2`, `@magic-sdk/react-native@6.0.2`, `@magic-sdk/types@5.0.1`, `magic-sdk@6.0.2`
  - Import regeneratorRuntime in Magic JS (non-CDN version) [#210](https://github.com/magiclabs/magic-js/pull/210) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Sep 14 2021)

#### 🐛 Bug Fix

- `@magic-sdk/provider@6.0.1`, `@magic-sdk/react-native@6.0.1`, `magic-sdk@6.0.1`
  - Fix SemVer cyclic dependency issues with some hacks [#209](https://github.com/magiclabs/magic-js/pull/209) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Sep 14 2021)

#### 💥 Breaking Change

- `@magic-sdk/commons@2.0.0`, `@magic-sdk/provider@6.0.0`, `@magic-sdk/react-native@6.0.0`, `@magic-sdk/types@5.0.0`, `magic-sdk@6.0.0`
  - v6.0.0 [#208](https://github.com/magiclabs/magic-js/pull/208) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Thu Sep 02 2021)

#### 🚀 Enhancement

- `@magic-sdk/provider@5.1.0`
  - [Feat]: Update type signature of `RpcProviderModule` to implement Web3's `AbstractProvider` [#201](https://github.com/magiclabs/magic-js/pull/201) ([@adenekan41](https://github.com/adenekan41) [@smithki](https://github.com/smithki))
  - bypass webcrypto on non web platforms [#200](https://github.com/magiclabs/magic-js/pull/200) ([@dgerrellsMagic](https://github.com/dgerrellsMagic))

#### Authors: 3

- [@dgerrellsMagic](https://github.com/dgerrellsMagic)
- Adenekan Wonderful ([@adenekan41](https://github.com/adenekan41))
- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Aug 31 2021)

#### 💥 Breaking Change

- `@magic-sdk/provider@5.0.0`, `@magic-sdk/types@4.0.0`
  - Custom session duration [#199](https://github.com/magiclabs/magic-js/pull/199) ([@dgerrellsMagic](https://github.com/dgerrellsMagic))

#### 🔩 Dependency Updates

- Update `auto` [#195](https://github.com/magiclabs/magic-js/pull/195) ([@smithki](https://github.com/smithki))

#### Authors: 2

- [@dgerrellsMagic](https://github.com/dgerrellsMagic)
- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Mon Aug 16 2021)

#### 🐛 Bug Fix

- `@magic-sdk/commons@1.2.1`, `@magic-sdk/provider@4.4.2`, `@magic-sdk/react-native@4.4.2`, `@magic-sdk/types@3.2.2`, `magic-sdk@4.4.2`
  - Migrate unit tests to Jest [#194](https://github.com/magiclabs/magic-js/pull/194) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Mon Aug 09 2021)

#### 🐛 Bug Fix

- `@magic-sdk/types@3.2.1`
  - register access control rpc error code [#193](https://github.com/magiclabs/magic-js/pull/193) ([@Dizigen](https://github.com/Dizigen))

#### Authors: 1

- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Wed Jul 28 2021)

#### 🚀 Enhancement

- `@magic-sdk/commons@1.2.0`, `@magic-sdk/provider@4.4.0`, `@magic-sdk/react-native@4.4.0`, `@magic-sdk/types@3.2.0`, `magic-sdk@4.4.0`
  - Add explicit JSDelivr entry-point for `magic-sdk` [#191](https://github.com/magiclabs/magic-js/pull/191) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Fri Jun 11 2021)

#### 🐛 Bug Fix

- `@magic-sdk/react-native@4.3.1`
  - Upgrade @aveq-research/localforage-asyncstorage-driver [#183](https://github.com/magiclabs/magic-js/pull/183) ([@Ethella](https://github.com/Ethella))

#### Authors: 1

- Jerry Liu ([@Ethella](https://github.com/Ethella))

---

# (Tue May 04 2021)

#### 🚀 Enhancement

- `@magic-sdk/provider@4.3.0`
  - Add test-mode prefix to Ethereum RPC methods [#181](https://github.com/magiclabs/magic-js/pull/181) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Fri Mar 19 2021)

#### 🐛 Bug Fix

- `@magic-sdk/types@3.1.1`
  - register "inactive recipient" rpc error code [#170](https://github.com/magiclabs/magic-js/pull/170) ([@Dizigen](https://github.com/Dizigen))

#### Authors: 1

- David He ([@Dizigen](https://github.com/Dizigen))

---

# (Mon Mar 15 2021)

#### 🚀 Enhancement

- `@magic-sdk/provider@4.2.0`, `@magic-sdk/types@3.1.0`
  - Add testing framework [#168](https://github.com/magiclabs/magic-js/pull/168) (harry [@smithki](https://github.com/smithki) [@harryEth](https://github.com/harryEth))

#### Authors: 3

- [@harryEth](https://github.com/harryEth)
- harry (harry)
- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Thu Jan 28 2021)

#### 🐛 Bug Fix

- `@magic-sdk/provider@4.1.1`
  - Support UTF-8 characters when encoding iframe options to Base64 [#160](https://github.com/magiclabs/magic-js/pull/160) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Sat Jan 23 2021)

#### 🚀 Enhancement

- `@magic-sdk/commons@1.1.0`, `magic-sdk@4.1.0`
  - Iframe accessibility improvements: Add `title` attribute and auto-focus when UI is showing [#158](https://github.com/magiclabs/magic-js/pull/158) ([@smithki](https://github.com/smithki))
- `@magic-sdk/provider@4.1.0`
  - Improve i18n Support [#157](https://github.com/magiclabs/magic-js/pull/157) ([@Dizigen](https://github.com/Dizigen) [@smithki](https://github.com/smithki))

#### 🔩 Dependency Updates

- [Snyk] Security upgrade snyk from 1.360.0 to 1.425.4 [#153](https://github.com/magiclabs/magic-js/pull/153) ([@snyk-bot](https://github.com/snyk-bot) [@smithki](https://github.com/smithki))

#### Authors: 3

- David He ([@Dizigen](https://github.com/Dizigen))
- Ian K Smith ([@smithki](https://github.com/smithki))
- Snyk bot ([@snyk-bot](https://github.com/snyk-bot))

---

# (Wed Dec 02 2020)

#### 🐛 Bug Fix

- `@magic-sdk/provider@4.0.2`
  - Remove ES6 Proxy references [#154](https://github.com/magiclabs/magic-js/pull/154) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Dec 01 2020)

#### 🐛 Bug Fix

- `@magic-sdk/commons@1.0.1`, `@magic-sdk/provider@4.0.1`, `@magic-sdk/react-native@4.0.1`, `@magic-sdk/types@3.0.1`, `magic-sdk@4.0.1`
  - Add 'importHelpers: true' to base tsconfig.json [#152](https://github.com/magiclabs/magic-js/pull/152) ([@smithki](https://github.com/smithki))

#### 🏠 Internal

- Cleanup internal scripts [#150](https://github.com/magiclabs/magic-js/pull/150) ([@smithki](https://github.com/smithki))

#### 📝 Documentation

- `@magic-sdk/commons@1.0.1`, `@magic-sdk/provider@4.0.1`, `@magic-sdk/react-native@4.0.1`, `@magic-sdk/types@3.0.1`, `magic-sdk@4.0.1`
  - Fix incorrect TypeScript project references and update READMEs with changelog links [#151](https://github.com/magiclabs/magic-js/pull/151) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

# (Tue Nov 17 2020)

#### 💥 Breaking Change

- `@magic-sdk/commons@1.0.0`, `@magic-sdk/provider@4.0.0`, `@magic-sdk/react-native@4.0.0`, `magic-sdk@4.0.0`
  - [All packages] Internal API changes & Cleanups [#149](https://github.com/magiclabs/magic-js/pull/149) ([@smithki](https://github.com/smithki))

#### 🐛 Bug Fix

- `@magic-sdk/provider@4.0.0`, `@magic-sdk/react-native@4.0.0`, `@magic-sdk/types@3.0.0`, `magic-sdk@4.0.0`
  - Update CHANGELOGs and CONTRIBUTING guide [#146](https://github.com/magiclabs/magic-js/pull/146) ([@smithki](https://github.com/smithki))

#### 🏠 Internal

- `@magic-sdk/provider@4.0.0`, `@magic-sdk/react-native@4.0.0`, `@magic-sdk/types@3.0.0`, `magic-sdk@4.0.0`
  - Simplify scripts [#147](https://github.com/magiclabs/magic-js/pull/147) ([@smithki](https://github.com/smithki))

#### Authors: 1

- Ian K Smith ([@smithki](https://github.com/smithki))

---

