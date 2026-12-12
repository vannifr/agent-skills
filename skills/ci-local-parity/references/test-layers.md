# Test layers, verify stamps and CI sharding

Supporting detail for [../SKILL.md](../SKILL.md), section "Pipeline and
verify speed". Goal: the same slow suite does not run three times per change
(pre-commit, pre-push, CI) and nothing gets weaker for it.

## 1. Choose the layer from the changed paths, fail closed

Two layers: **light** (lint, types, secrets, ratchets, fast tests) and
**full** (light plus the heavy tests: end-to-end, browser, performance).

One function maps the list of changed paths to a layer. Rules:

- Empty or unknown list: **full**.
- Any path that is code, a hook, the pipeline file, the verify script, the
  parity register or a heavy test file: **full**.
- **Light** only when every path matches an allowlist of provably safe
  patterns (documentation, specs, backlog, light test files).
- CI always runs full. The layer choice is a local speed-up, never an
  exception to parity.

Keep the table and the heavy-test list in one tested module. Every consumer
(verify script, hook, test runner) imports it; a test fails when a second copy
of the list exists or differs.

Must-fail tests, each proving the layer is `full`:

| Changed paths | Expected |
|---|---|
| a source file | full |
| a hook file | full |
| the pipeline file | full |
| a heavy test file | full |
| a path matching no pattern | full |
| an empty list | full |
| only a documentation file | light |

A selector proven only on the "light" row is unproven.

## 2. Where each layer runs

- `pre-commit`: the light layer, network-free, seconds to about a minute.
- `pre-push`: the full layer for the pushed trees, unless a valid stamp for
  that tree exists (section 3). Documentation-only pushes may use the light
  layer in a clean clone.
- CI: full layer, always, as its own named steps.
- Never run the full verify synchronously in `pre-commit`: that costs
  minutes per commit. Keep `pre-commit` light (secret scan, doc check, lane
  choice), run the full verify in the background from `post-commit` and write
  the tree stamp when it passes; `pre-push` then checks only the stamp. A
  slow, network-bound scanner in `pre-push` belongs in CI only. Log hook
  wait times and check them against a budget; background verify time does
  not count against the hook budget.

Measure before and after (per layer, per step) and record the numbers; a
layering that does not shorten the push-to-green time is not worth its
complexity.

## 3. Verify stamp: one run per tree

A stamp records "verify passed" for a **tree hash**, so pre-push does not
rerun what pre-commit already proved.

- Write the stamp only when the working tree equals the index. `git status
  --porcelain` misses files flagged assume-unchanged or skip-worktree, so also
  require every entry of `git ls-files -v` to start with `H`. Probe: a file
  whose working copy differs from the index under those flags must produce no
  stamp.
- Pre-push reads the pushed refs from stdin and checks the tree of **each**
  pushed sha (`<sha>^{tree}`), never `HEAD^{tree}`. A push of another branch or
  sha would otherwise ride on an unrelated stamp. No lines on stdin, a
  deletion or an unknown sha: no stamp, run the gate.
- A stamp covers only the tree. State outside the tree (live configuration,
  other repositories, services) is not covered; those checks stay in
  pre-push.
- Give the stamp a short maximum age (hours, not days) and bind it to a
  fingerprint of the verifier files and tool versions; a changed verifier
  invalidates every stamp.
- Take a lock so two concurrent runs cannot write or consume a stamp
  for each other's tree.

## 4. Shard the heavy layer in CI

- Split the heavy tests into a fixed number of shards no larger than the
  runner capacity (e.g. at most 2 concurrent steps when the agent runs 2
  workflows). More shards than slots only queue.
- Every shard prints its executed-test count and fails when the count is zero.
  A shard that selects nothing is a silent pass.
- A test proves the union of the shards equals the full list: a heavy test
  file in no shard fails the build.
- The split is deterministic (by name or a recorded duration table), not
  random, so a rerun repeats the same shards.

## 5. Reuse installs between steps

- Install dependencies once per pipeline (or per lockfile hash) and reuse the
  result through a cache or shared workspace instead of reinstalling per step.
- Key the cache on the lockfile hash. A missing or stale cache falls back to a
  clean install, never to a partial one.
- Steps that run concurrently only **read** the shared install; a step that
  writes into it runs alone.
- Prove it: the second step's log shows the cache hit and no network fetch.

## 6. Run changed tests in a fresh clone at another path

Tests that assume the checkout path or leftover files pass locally and fail in
CI. Run the changed tests in a fresh clone at a different directory before
pushing (a small script that clones the index tree into a temporary directory
and runs the light layer there).

## 7. Report a dead forge credential as its own outcome

An invalid or expired token shows up as an HTTPS prompt failure ("could not
read Username") or a hanging `git ls-remote`. Hooks and push checks report it
as its own outcome, not as a test failure or a skip. For your own repository an
SSH remote avoids the token; do not paste a token into the repository or the
environment to work around it.
