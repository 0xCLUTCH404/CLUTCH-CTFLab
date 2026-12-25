# Technical guide

## Prerequisites

Node.js 22+ for development and tests. The browser app has no npm runtime dependencies; Docker is optional.

## Reproducible example

```sh
npm test
npm run build
python -m http.server 8000
```

Check five tiers, 120 prompts, variant alternation, first-attempt scoring and bundle freshness. In a browser finish a session, check keyboard and mobile behavior; container job verifies static delivery.

## Validation and CI

```sh
npm test
node --check bundle.js
```

CI checks JavaScript syntax and existing test/build invariants, then builds and serves the Docker container. No npm runtime dependencies are declared. Review the container base image separately.

## Operational limitations

Browser-local teaching quiz, not an exploitation platform or certification. Answers and scores can be inspected/changed client-side. Session storage only tracks the session number; no account or backend. Container base tag is mutable until pinned by a maintainer.

See [architecture](../ARCHITECTURE.md), [security](../SECURITY.md) and [contribution workflow](../CONTRIBUTING.md).
