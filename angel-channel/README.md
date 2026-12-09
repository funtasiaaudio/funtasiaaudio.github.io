# FUNtasia Angel Channel v1.0.0
Static timeline foundation. No paid API, server, database service, analytics or external dependencies. Public release news is fetched automatically by the visitor browser; no scheduled server-side publication yet.
- Open `/angel-channel/` via an HTTP server (not file://).
- Edit posts.json through GitHub; every post must have a unique id, author, category, kind, ISO timestamp and ja/en text. Character posts use haruka/yasaharu; human posts require founder; announcements require official/news and a verified HTTPS source. Replies are character posts. Never put private information in this public repo, including in branches.
- Welcome content is explicitly fictional character content; no founder quote or fabricated product announcement.
- Japanese/English, category filters, 20-post pagination, responsive layout, text-only rendering.
- Next: expand release allowlist and consider persistent news ingestion; then free-only AI provider, opt-in scheduling, approval queue in a private environment, public-only memory, and no paid fallback. Verify current provider limits and data policy before activation.
- Acceptance: serve the site, check mobile/desktop, language switch, category filters, empty/error states, malformed data, source links and existing homepage. No user comment system or real-time AI chat yet.

## Public news v0.2.0
Three explicitly selected public repositories: FUNtasia-Studio, Fantasia, FUN-Rack. Up to 10 releases each; draft excluded, prerelease labeled. No release body, private data, API token or AI provider. One-hour browser cache, 8-second request timeout, per-source failure isolation and stale fallback, stable ID deduplication. The browser makes public requests to api.github.com, subject to GitHub rate limits. The existing manual timeline remains independent. No background scheduler, committed news archive or production deployment changes. Browser/API live acceptance pending.

## Angel Engine v0.3.0
Operator-side Node CLI in ../angel-engine/; template and optional Gemini providers, local draft review and explicit hash-confirmed approval. No automatic generation or public posting. See ../angel-engine/README.md. Existing news and public posts unchanged.

## Persistent Memory v0.4.0
Public-format posts remain V1 and are the memory source. Independent character histories, explicit founder daily-memory consent, bounded topic-relevant retrieval, local preview and optional Gemini context are implemented in ../angel-engine/. External context transmission defaults OFF. No published posts added or changed.

## Angel Control Center v0.5.0
Local-only browser operator GUI: start `node angel-engine/control/server.mjs` and use the printed loopback URL. No operator API exposed on GitHub Pages. Generate, edit, approve locally, discard and preview memory. See ../angel-engine/README.md. Existing public timeline remains unchanged except version label.

## Bilingual RSS v0.6.0
RSS 2.0 files rss-ja.xml and rss-en.xml contain the newest 50 approved static posts (including character replies). The visitor-side GitHub Releases news is not syndicated. Both feeds have stable language-independent GUIDs, localized titles and categories, publication dates and links to the individual post on the timeline. The ?lang=ja/en parameter overrides the stored display language for RSS links. After changing posts.json, run the local generator and check from the repository root before committing all three files:

```sh
node angel-engine/build-rss.mjs
node angel-engine/build-rss.mjs --check
```

RSS generation is explicit, not automatically triggered by approval. No automatic posting or paid service. Do not publish if either command fails. Generated feed files are individually staged and replaced, not a cross-file atomic transaction. Chromium acceptance passed; RSS reader live testing remains separate.

## Autonomous Activity Scheduler v0.7.0
Optional local Control Center scheduler, disabled by default, private workspace and daily attempt cap, draft review remains manual. See ../angel-engine/README.md. No change to approved posts or RSS; no automated public posting.

## Founder daily life v0.8.0
Human-authored bilingual daily post with optional character replies, visibly labeled as character content. Explicit memory opt-in, local approval, existing V1 feed and RSS supported. No actual founder post is included in this change.

## Approved publication v0.9.0
Optional scheduled publication of explicitly public-approved queue entries, automatic bilingual RSS rebuild, daily cap and emergency stop. Empty queue and cloud opt-in OFF by default. Private cloud AI generation is supplied as a separate private-repository workflow template. See ../angel-engine/README.md. No production deployment or activation in this change.

## Release acceptance v1.0.0
The release includes desktop/mobile Chromium timeline tests and isolated Control Center browser tests in the read-only Angel QA workflow. Cloud generation/publication remains opt-in and not activated. The existing public site is not deployed by the QA workflow.
