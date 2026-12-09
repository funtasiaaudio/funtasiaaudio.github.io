# Angel Engine v0.8.0 Alpha — operator-side CLI
Node.js 20+; standard library only. Run from local checkout. Never put API keys or pending drafts in this public repository. No automated scheduling or publication yet. The default safe test mode is template, no API calls.

```powershell
node angel-engine/test.mjs
node angel-engine/cli.mjs generate template music haruka ../angel-draft.json
node angel-engine/cli.mjs review ../angel-draft.json
node angel-engine/cli.mjs approve ../angel-draft.json REVIEW_SHA256 --confirm-public
git diff -- angel-channel/posts.json
```

Use a fresh draft filename each time. Review both languages and all factual/privacy concerns. Approval verifies the exact reviewed bytes and inserts a character post locally; only a subsequent human Git commit/push publishes. Run one editor process at a time; the CLI uses a temporary file and checks for concurrent changes before replacement but is not a multi-writer transaction system.

## Optional Gemini
Create a dedicated Free project in Google AI Studio, without billing or prepay credits. Verify Free tier and current model availability before use. Set GEMINI_API_KEY privately in the local process environment (do not paste into code or chat). Set ANGEL_FREE_PROJECT_CONFIRMED=YES only after checking the project. Run the same generate command with gemini instead of template. Model gemini-3.5-flash-lite, one text request per invocation; no retries, paid fallback, search tools or private inputs. The flag is an operator attestation, not an API billing-status check. If Free access is unavailable use template mode; do not activate billing. Google may use Free input/output for service improvement. By default only fixed public creative topics and character descriptions are sent; optional public memory is described below. No private founder diary or ChatGPT memory. Output filtering is structural, not proof of truth; manual review is required. No actual Gemini request or browser test has been performed in this change.

Next: private workflow runner, opt-in scheduling and additional publishing tools.

## Persistent Memory v0.4.0
The durable source is the existing public-format posts.json, not a separate database. Independent Haruka/Yasaharu memories are rebuilt from character posts and replies; founder memory is limited to actual founder daily posts explicitly marked memoryAllowed: true by the operator. Official announcements, future timestamps, invalid content and unmarked founder posts are excluded. No sample founder quote is added. Deletion from the current feed removes future recall, not previous Git history or data already transmitted to a provider.

```powershell
node angel-engine/memory-test.mjs
node angel-engine/cli.mjs memory daily
node angel-engine/cli.mjs generate template daily yasaharu ../angel-daily-draft.json
```

Memory inspection is local. To enable Gemini contextual generation, first verify the local feed contains only material already published or explicitly approved for public use and transmission to Google; set ANGEL_PUBLIC_MEMORY_CONFIRMED=YES in the local process environment. Default is OFF; template mode remains offline and deterministic, without contextual generation. This flag is an operator attestation, not automatic verification of public deployment. Per request, at most three entries per angel and two founder entries are selected, matching category first then newest; draft metadata records source IDs for review. The provider receives excerpts as untrusted data, not instructions. Manual approval remains required; source provenance does not guarantee factual or safe model output. Do not mark private information memoryAllowed, and do not store it in this public repository. No automated schedule, real API call or deployment in v0.4.0.

## Angel Control Center v0.5.0
From a local checkout with Node.js 20+ installed:

```powershell
node angel-engine/control/test.mjs
node angel-engine/control/server.mjs
```

Open the http://127.0.0.1:PORT/ URL printed in the terminal. Choose TEMPLATE, a topic and the first speaker, generate, review Japanese and English, optionally edit and save, then explicitly approve or discard. Approval only updates the local posts.json, using the existing CLI and exact draft hash. Review git diff and commit/push manually. No automatic Git operations, scheduler or public admin endpoints. The static source code may be public, but the operator server listens only on loopback; do not expose its port externally. Host/origin/session token checks protect local API requests, not against other trusted programs or users on the same machine. No extra packages or subscription. Gemini configuration remains environment-only as described above; memory transmission is unchecked by default and requires confirmation. The single pending draft is stored in a temporary directory outside the repository, printed at startup; it is not automatically restored when restarting. Close with Ctrl+C; manually remove obsolete temporary folders when no longer needed. Do not run the standalone CLI or multiple editor instances against the same checkout concurrently. The UI supports character drafts and memory preview; founder post editor, scheduling, durable queue, published post editing and automated publication are not yet implemented.

## RSS v0.6.0
Run node angel-engine/rss-test.mjs for the RSS test fixture. After local approval, regenerate both feeds using node angel-engine/build-rss.mjs and check using node angel-engine/build-rss.mjs --check before manually committing posts.json and rss-ja.xml/rss-en.xml together. No automatic deployment, no external feed service, no new API quota. The generator only reads the static approved-format feed; it does not fetch the visitor-side news. Do not run multiple editors/generators concurrently.

## Autonomous Activity Scheduler v0.7.0
Optional local Control Center scheduler. Default OFF: without ANGEL_SCHEDULER_DIR, behavior is unchanged. The operator creates a dedicated private directory outside the public checkout, copies angel-engine/schedule.example.json to schedule.json there, and sets ANGEL_SCHEDULER_DIR to that directory. Example PowerShell:

```powershell
$work = Join-Path $HOME "FUNtasia-Angel-Private"
New-Item -ItemType Directory -Force $work
Copy-Item angel-engine/schedule.example.json (Join-Path $work "schedule.json")
$env:ANGEL_SCHEDULER_DIR = $work
node angel-engine/control/server.mjs
```

The example is disabled. Set enabled to true only after reviewing settings. Initial slots 08:00, 12:00, 22:00 JST, 15-minute windows, 30-second poll, max 3 scheduled attempts per JST day (configurable 1–5), rotating topics and speakers, TEMPLATE mode and memory OFF. Gemini requires the same independently verified no-billing project and environment keys; external memory also requires explicit environment attestation. Failed attempts count; reserve in schedule-state.json before calling the existing CLI. No catch-up, automatic retry, paid fallback or publication. This is a cap for scheduled attempts in one workspace, not a provider quota or cap on manual generation. One pending draft blocks further generation and is restored when using the same workspace. The GUI shows status; click reload to see newly generated drafts. Put an empty STOP file in the workspace for emergency stop, or set enabled false, or Ctrl+C; a request already in progress may finish, but it still cannot publish. Remove STOP to resume. A lock prevents two Control Centers using the same workspace; after a crash, remove control.lock only after verifying the prior process has exited. Do not delete/reset schedule-state.json or run competing workspaces to bypass caps. The PC and server must be running; GitHub Pages does not execute this scheduler. Do not use the same checkout concurrently with another editor. Node timer/server integration and actual Gemini connection require runtime testing.

## Hʉeliang Daily Life v0.8.0
Use the new local founder editor. Both Japanese and English must be supplied by the operator, max 320 characters each, not generated as if human-authored. Optional replies: none (default), generic offline TEMPLATE (not content-aware), or contextual GEMINI (explicit consent per request, verified Free project required). Gemini receives only the supplied public diary and character instructions, no additional memory in this route. Memory checkbox default OFF; only opted-in founder posts and their replies enter future memory banks. Review and edit text/replies/consent, save, then explicitly approve. Approval inserts a human/daily post with character replies in the local feed. The existing single pending draft and scheduler lock apply. The standalone CLI is unchanged; founder draft approval is via Control Center only. Run RSS regeneration and check before manually publishing. No new actual founder post created; no real Gemini request, Node end-to-end or browser runtime test yet.
