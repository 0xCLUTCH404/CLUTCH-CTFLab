# Architecture

## Data flow

`questions.js` stores two variants per level; `session.js` selects variants and shuffles steps within tiers; `score.js` tracks first-attempt success; `app.js` renders the UI. `build.mjs` generates `bundle.js` for file:// support. `Dockerfile` serves static assets.

## Runtime and trust boundaries

Node.js 22+ for development and tests. The browser app has no npm runtime dependencies; Docker is optional.

Browser-local teaching quiz, not an exploitation platform or certification. Answers and scores can be inspected/changed client-side. Session storage only tracks the session number; no account or backend. Container base tag is mutable until pinned by a maintainer.

## Verification

Check five tiers, 120 prompts, variant alternation, first-attempt scoring and bundle freshness. In a browser finish a session, check keyboard and mobile behavior; container job verifies static delivery.

See [technical guide](docs/technical-guide.md) and [security policy](SECURITY.md).

## Studio workspace (development preview)

Six synthetic interactive incident/security/forensics/scope/access/recovery investigations supplement the original 60 quizzes. Search evidence, select records, choose follow-up, see transparent scoring and export results.

The JavaScript lab evaluator is separate from the existing quiz model. Browser and desktop build share the generated bundle.
