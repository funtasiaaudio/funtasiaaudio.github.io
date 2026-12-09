# FUNtasia Angel Channel v0.1.0 Alpha
Static timeline foundation. No paid API, server, database service, analytics or external dependencies. No automatic publication in this version.
- Open `/angel-channel/` via an HTTP server (not file://).
- Edit posts.json through GitHub; every post must have a unique id, author, category, kind, ISO timestamp and ja/en text. Character posts use haruka/yasaharu; human posts require founder; announcements require official/news and a verified HTTPS source. Replies are character posts. Never put private information in this public repo, including in branches.
- Welcome content is explicitly fictional character content; no founder quote or fabricated product announcement.
- Japanese/English, category filters, 20-post pagination, responsive layout, text-only rendering.
- Next: release allowlist and deduplicated news ingestion; then free-only AI provider, opt-in scheduling, approval queue in a private environment, public-only memory, and no paid fallback. Verify current provider limits and data policy before activation.
- Acceptance: serve the site, check mobile/desktop, language switch, category filters, empty/error states, malformed data, source links and existing homepage. No user comment system or real-time AI chat yet.
