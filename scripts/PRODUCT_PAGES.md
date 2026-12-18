# Audio product pages and SEO maintenance

新作をカタログに追加する前に、[カタログ公開前チェック](../docs/CATALOG_RELEASE_PREFLIGHT_JA.md)で6言語の一覧と配布情報を揃えてください。

After changing the six catalogs or product description data, run `node scripts/generate-product-pages.mjs` from the repository root. It synchronizes product metadata, schema, alternatives, sitemap and the product section of llms.txt without deleting other sections. It preserves manually placed tutorial links and derives backlinks from same-language articles. Validation runs before writing. The inventory is inferred from the English catalog; locales must match. Review obsolete pages and sitemap URLs explicitly when retiring products.

Use `node scripts/seo-maintenance.mjs --write` to refresh article backlinks without rebuilding products, and `node scripts/seo-maintenance.mjs --check` for read-only validation. `node scripts/test-seo-maintenance.mjs` runs unit tests. GitHub Actions runs tests and validation on relevant PRs and main changes. This does not measure live HTTP, browser layout or search indexing.

Pack-member pages use reviewed `pack-plugin-data.json` and static pages. Update pack tag, ZIP, member versions, descriptions, localized pages and QA rows together when a pack changes. Review source release evidence before changing qaReleasePins. The check rejects stale pack release links, member versions and QA release pins; it does not infer or regenerate individual pack release evidence automatically. Review pricing, feature claims, translations and artwork before deployment.

## Korean Fantasia pilot (2026-12-18)

The two pages under `catalog/ko/` are a scoped Korean localization, not a seventh complete product catalog. Keep version, downloads, specifications, metadata and source credits synchronized with the official product and library pages. The generator retains the Korean alternate and entry links on the six Fantasia detail pages. The Korean gugak collection covers a different scope from the complete Fantasia Libraries hub; link to it as a related page, not as a hreflang equivalent. Retain the related links on the English and Japanese full library hubs. Add future equivalent Korean product pages to the sitemap and supply reciprocal hreflang links. Korean manuals, GUI, and full catalog translation are not part of this pilot.
