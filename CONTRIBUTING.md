# Contributing

1. Read [README](README.md), [architecture](docs/ARCHITECTURE.md) and [security policy](SECURITY.md).
2. Discuss substantial changes before implementation. For a bug, include expected and actual behavior and a sanitized reproduction.
3. Create a focused branch from the default branch. Keep changes and tests in the same PR where practical; do not split changes solely to inflate contribution counts.
4. Node.js 22+ for development and tests. The browser app has no npm runtime dependencies; Docker is optional.

Run from the repository root:

```sh
npm test
node --check bundle.js
```

Check five tiers, 120 prompts, variant alternation, first-attempt scoring and bundle freshness. In a browser finish a session, check keyboard and mobile behavior; container job verifies static delivery.

5. In your PR describe scope, test evidence, known limitations and any AI assistance. Never commit secrets, private data or unauthorized third-party material. Keep the existing license and credits intact; if licensing is unclear, discuss before submitting copied material.
6. Wait for CI and review. A passing run is not an independent security audit.
