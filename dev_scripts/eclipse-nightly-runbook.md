# Eclipse nightly development runbook

## Branches and validation

- `master`: preserved; do not modify or merge into it as part of nightly work.
- `development`: shared integration branch. Fetch its current head at the start of every session.
- `eclipse/nightly-YYYYMMDD-<short-topic>`: one candidate per focused change. Start from the current development SHA. Keep source-only commits and meaningful messages.
- CI: [Eclipse development validation](https://github.com/RobSauceLegend/Hoenn-Eclipse/actions/workflows/eclipse-validation.yml). Pushes to development and nightly candidate branches trigger the workflow. It installs the Linux ARM toolchain, runs the repository build script, checks the output's size and GBA header, runs the existing first-frame smoke test and engine tests, and records the validation outcome against the exact commit. ROMs are not published.
- Before promoting any candidate, check the specific workflow run with `head_sha` matching the candidate's final SHA and conclusion `success`. A green check cannot be inferred from a previous build or a queued run.
- Promote only with a normal fast-forward after checking that development is still the original base. If it moved, leave the candidate intact and reconcile on a fresh branch, rerunning validation. Never force-push. If CI is missing, queued, failed or cancelled, preserve the candidate and investigate on the next session. Do not promote it as verified.
- Record SHA, workflow URL, validated checks, actual changes, and any blocked tests in nightly reports. First-frame startup and engine tests do not constitute a full graphical or gameplay playtest. For map changes, additionally verify map references, reciprocal connections, collision/warp bounds, and progression constraints with static checks or actual playtests when available.

## Priorities

- Original high-quality pixel art, suitable palettes and tilesets; richer environments without replicating other games' specific artwork or layouts.
- Original, expanded exploration zones, thoughtful connections and rewards.
- Location-specific original battle scenery and practical overworld environmental animation.
- Retire the unfinished Route 101 island proposal; preserve normal progression and approved original character/creature designs.
- Work incrementally: one coherent change at a time; preserve source history, and do not make unrelated gameplay changes.

## When tooling is limited

Repository access can work independently of a local compiler. Use the connected GitHub tools for source-file reads and small, reviewable commits if local checkout is unavailable, and rely on the CI workflow for build validation. Never claim local execution or automated graphical testing when only remote status was observed. If neither implementation nor verification is possible, report the specific blocker next to the candidate branch or commit. No credentials, paid services, or public compiled game files are required by this workflow.
