# Changelog

## 2.1.0

### Changed

- Releases publish through npm trusted publishing only; the `NPM_TOKEN` fallback is gone.
- The README no longer has a Support section.

## 2.0.0

### Security

- The wrapped value is no longer an enumerable property of a `Redacted` instance. Before, object spread (`{ ...redacted }`), `Object.assign`, `Object.keys`/`Object.entries`, `structuredClone` (and so `postMessage` and worker threads), and `util.inspect` with `customInspect: false` exposed the plain value.

### Fixed

- Importing the package no longer throws `ReferenceError: process is not defined` in browsers and runtimes without `process`; the default redacted message is used there.
- The published type declarations keep their JSDoc comments.

### Changed

- Deep-equality checks that compare own enumerable properties (Jest `toEqual`/`toStrictEqual`, `util.isDeepStrictEqual`, lodash `isEqual`) now consider any two `Redacted` instances equal, whatever they wrap.
- `package.json` declares `"engines": { "node": ">=22" }`, `"type": "commonjs"` and `"sideEffects": false`.
- Development: pnpm 12 (the only package manager for installs and scripts), TypeScript 7, Biome 2 instead of ESLint and Prettier, Vitest 5 instead of Jest, commitlint 21; CI type-checks and tests on Node.js 22, 24 and 26. Releases publish with `npm publish` through npm trusted publishing (OIDC) with provenance.
