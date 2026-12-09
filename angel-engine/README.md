# Angel Engine v1.0.0 — operator-side CLI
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


## Approved automatic publication v0.9.0

This is opt-in. The public repository queue is initially empty. Only content already explicitly approved for **immediate public repository visibility** may enter it. It is visible on GitHub (and potentially as a static file on Pages) even before its scheduled time; it is NOT an embargo or private draft store. Never place pending, confidential or unreleased material there.

### Stage a reviewed draft

Use a local private draft outside the repository (the Control Center prints its directory). Review both languages and all replies. For character drafts use cli.mjs review; for founder drafts inspect the exact saved file in the Control Center and obtain its SHA-256 using Get-FileHash -Algorithm SHA256. Then:

```powershell
node angel-engine/publish.mjs stage ../private-draft.json REVIEW_SHA256 2026-12-10T08:00:00+09:00 --confirm-public-queue
node angel-engine/publish.mjs check
git diff -- angel-engine/approved-queue.json
```

Use the lowercase SHA-256 from the reviewed file and a future date. Commit the approved queue only after verifying it. Staging does not delete the draft; discard it in Control Center after staging to avoid double approval. Do not approve the same draft immediately as well. The publisher validates all entries, checks post hashes, takes one due item at a time, caps successful scheduled publications at three per JST day, and rejects duplicate IDs. Hashes detect accidental changes, not malicious repository writers. The queue timestamp is the intended publication time; delayed publication retains it.

### Enable GitHub Actions publication

First merge only after actual QA and verify the site's existing Pages publishing source. For branch-based Pages, normal GITHUB_TOKEN commits do not trigger Pages builds. Do not switch the existing Pages deployment method just for Angel Channel. To enable the supplied workflow, create a fine-grained personal access token scoped ONLY to this repository with Contents read/write (no workflow/admin permissions), store it as Actions secret ANGEL_PUBLISH_TOKEN, and set repository variable ANGEL_CLOUD_PUBLISH_ENABLED=YES. Verify branch rules allow normal pushes without bypassing protections and that a token-authenticated push actually triggers the site's build. If branch rules prohibit pushes, keep the publisher disabled and use manual PR/merge. Never put the token in source, logs or chat.

The scheduled workflow runs at approximately 08:07 / 12:07 / 22:07 JST on main (GitHub may delay it). It stages only the queue, posts.json and two RSS files in a single Git commit; non-fast-forward push fails instead of force-pushing or retrying. Both RSS files are rebuilt and checked before commit. The local file replacement is not a filesystem-wide atomic transaction; the remote Git commit is the publication unit. Run the publisher only in a clean checkout. To stop, set ANGEL_CLOUD_PUBLISH_ENABLED=NO and cancel any already running publication job; disable the workflow if needed. No enabled schedule, token or production write is performed by this development change.

### Private cloud AI draft generation

The file private-draft-workflow.example.yml is an INSTALLATION TEMPLATE, not an active workflow. Create a separate PRIVATE repository, copy it into .github/workflows/angel-draft.yml, and pin ANGEL_SOURCE_SHA to a reviewed 40-character public source commit containing the engine. Set ANGEL_FREE_BUDGET_CONFIRMED=YES only after checking GitHub's included usage and configuring spending to stop at the included allowance (no paid usage). Set ANGEL_PRIVATE_GENERATION_ENABLED=YES to opt in; default provider TEMPLATE, or ANGEL_PROVIDER=gemini with a verified no-billing Gemini project, secret GEMINI_API_KEY and ANGEL_FREE_PROJECT_CONFIRMED=YES. The private workflow checks repository privacy before generating. It runs once daily at about 08:17 JST or manually, rotates fixed topics and speakers, sends no memory, creates one draft artifact retained for one day, and never pushes to the public site. Download privately, inspect, then stage through the local publisher. The workflow is not a hard provider-level quota; manual runs and other usage count separately. Do not enable paid usage or make the private repository public. This separate repository, secrets and budget have NOT been created or configured.

### RC tests

The read-only Angel Channel QA workflow checks syntax, existing fixture tests, RSS consistency and the publication queue. No real API calls, publishing or secrets in QA. A live Pages deployment, private runner configuration, Gemini request and native Windows acceptance remain separate. Chromium integration passed on the RC1 Linux runner.

## Release acceptance v1.0.0
The public timeline, local operator tools and optional cloud workflows are separate. The release retains the v0.9.0 feed, RSS and queue formats. Public-site deployment does not enable paid services, background generation or publication. The RC1 acceptance checks passed; deployment verification is a separate step. The browser QA uses isolated copies, fixture news responses and no Gemini credentials. It does not prove live release API availability or provider billing status.

### First launch
1. Obtain the reviewed source branch locally. Install a supported Node.js LTS (Node 24 recommended; no runtime npm package required).
2. Run `node angel-engine/control/server.mjs` and open the URL printed in the terminal. Generate in TEMPLATE mode, review, edit and approve locally. Regenerate RSS and review the git diff before any public commit.
3. Optional cloud generation: create the private repository and set its variables and secrets as described above. Leave both cloud opt-ins OFF until free allowances are verified. Never send credentials in chat or commit them.
4. Before enabling publication, verify Pages source/build behavior, scoped token, branch rules, and a harmless approved test entry. Keep the emergency stop available. No private repository, token or API key has been configured by this PR.

The only existing-site content correction in this release step is three Chinese artwork alt attributes. No product links, prices, files or catalog descriptions changed.

## v1.0.1 Local publication controls
The local Control Center can stage a reviewed draft at a future JST time, preview new approved posts and reservations, then explicitly commit and push the four approved-data files (posts, both RSS feeds, queue). No automatic push on approval. Requires a synchronized main checkout with the official origin, working Git credentials, no unrelated/untracked/staged changes, and no existing local commits. Preview checks existing posts/reservations are unchanged; publish rechecks content hash and fetches origin before writing. A rejected push preserves the local commit for manual recovery. Git credential prompts are disabled in the terminal; authenticate separately if required. No API key is sent to Git. Cloud scheduled publication is still opt-in and is not enabled by these controls. Reservations become publicly readable in GitHub before the requested release time. Stop the current server before updating; commit existing approved local posts and RSS before pulling the new code with rebase. Do not reset or overwrite local posts.

## v1.0.2 Cloud draft import
Download the private workflow artifact, extract angel-draft.json outside the public checkout, and select it in the local Control Center. Import supports the exact v1 memory-free character draft schema from the private workflow, maximum 16000 UTF-8 bytes. The server validates metadata and conversation, rejects already approved/reserved IDs and does not overwrite a pending draft. The imported draft retains its ID and requires the same review, editing and explicit approval as a local draft. The file is not an authenticated attestation of its origin: review the contents. No public upload, automatic approval or extra API request is performed. Cloud scheduled publishing remains separately opt-in.
