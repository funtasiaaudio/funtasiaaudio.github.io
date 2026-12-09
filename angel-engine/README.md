# Angel Engine v0.3.0 Alpha — operator-side CLI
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
Create a dedicated Free project in Google AI Studio, without billing or prepay credits. Verify Free tier and current model availability before use. Set GEMINI_API_KEY privately in the local process environment (do not paste into code or chat). Set ANGEL_FREE_PROJECT_CONFIRMED=YES only after checking the project. Run the same generate command with gemini instead of template. Model gemini-3.5-flash-lite, one text request per invocation; no retries, paid fallback, search tools or private inputs. The flag is an operator attestation, not an API billing-status check. If Free access is unavailable use template mode; do not activate billing. Google may use Free input/output for service improvement. Only fixed public creative topics and character descriptions are sent; no founder diary or ChatGPT memory. Output filtering is structural, not proof of truth; manual review is required. No actual Gemini request or browser test has been performed in this change.

Next: approved public memory, separate character history, private workflow runner and opt-in scheduling.
