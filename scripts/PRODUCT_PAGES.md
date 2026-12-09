# Audio product pages and SEO maintenance

新作をカタログに追加する前に、[カタログ公開前チェック](../docs/CATALOG_RELEASE_PREFLIGHT_JA.md)で6言語の一覧と配布情報を揃えてください。

After changing the six catalogs or product description data, run `node scripts/generate-product-pages.mjs` from the repository root. It synchronizes product metadata, schema, alternatives, sitemap and the product section of llms.txt without deleting other sections. It preserves manually placed tutorial links and derives backlinks from same-language articles. Validation runs before writing. The inventory is inferred from the English catalog; locales must match. Review obsolete pages and sitemap URLs explicitly when retiring products.

Use `node scripts/seo-maintenance.mjs --write` to refresh article backlinks without rebuilding products, and `node scripts/seo-maintenance.mjs --check` for read-only validation. `node scripts/test-seo-maintenance.mjs` runs unit tests. GitHub Actions runs tests and validation on relevant PRs and main changes. This does not measure live HTTP, browser layout or search indexing.

Pack-member pages use reviewed `pack-plugin-data.json` and static pages. Update pack tag, ZIP, member versions, descriptions, localized pages and QA rows together when a pack changes. Review source release evidence before changing qaReleasePins. The check rejects stale pack release links, member versions and QA release pins; it does not infer or regenerate individual pack release evidence automatically. Review pricing, feature claims, translations and artwork before deployment.
