# Angel Engine v0.4.0 Alpha — operator-side CLI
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

Next: operator control center, private workflow runner and opt-in scheduling.

## Persistent Memory v0.4.0
The durable source is the existing public-format posts.json, not a separate database. Independent Haruka/Yasaharu memories are rebuilt from character posts and replies; founder memory is limited to actual founder daily posts explicitly marked memoryAllowed: true by the operator. Official announcements, future timestamps, invalid content and unmarked founder posts are excluded. No sample founder quote is added. Deletion from the current feed removes future recall, not previous Git history or data already transmitted to a provider.

```powershell
node angel-engine/memory-test.mjs
node angel-engine/cli.mjs memory daily
node angel-engine/cli.mjs generate template daily yasaharu ../angel-daily-draft.json
```

Memory inspection is local. To enable Gemini contextual generation, first verify the local feed contains only material already published or explicitly approved for public use and transmission to Google; set ANGEL_PUBLIC_MEMORY_CONFIRMED=YES in the local process environment. Default is OFF; template mode remains offline and deterministic, without contextual generation. This flag is an operator attestation, not automatic verification of public deployment. Per request, at most three entries per angel and two founder entries are selected, matching category first then newest; draft metadata records source IDs for review. The provider receives excerpts as untrusted data, not instructions. Manual approval remains required; source provenance does not guarantee factual or safe model output. Do not mark private information memoryAllowed, and do not store it in this public repository. No automated schedule, real API call or deployment in v0.4.0.
