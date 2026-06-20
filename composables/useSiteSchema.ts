// Global schema.org defaults for the site-layer, driven by the per-locale
// `jsonLD` block in app.config.ts — the SAME neutral config shape as the
// app-layer (nuxt3_layer), for consistency between the two layers.
//
// Emits one Organization + one WebSite node via nuxt-schema-org's useSchemaOrg.
// Called once from app.vue's <script setup> (a guaranteed setup context — more
// reliable than a plugin for useSchemaOrg). Content pages add their own per-page
// nodes with useSchemaOrg([defineArticle(...)]) — those compose into the graph.
//
// NOTHING brand-specific here: all data comes from the consumer's app.config
// (`jsonLD[locale]` + `company.*`) and site config (`site.url`). With empty
// defaults nothing meaningful is emitted, so it's a safe zero-config drop-in.

/**
 * @typedef {Object} JsonLdLocaleBlock
 * @property {string}  [defaultTitle]
 * @property {string}  [defaultDesc]
 * @property {string}  [websiteName]
 * @property {string}  [websiteDesc]
 * @property {string}  [organisation]
 * @property {string}  [inLanguage]
 * @property {string[]} [sameAs]
 * @property {{ path?: string, width?: number, height?: number, caption?: string }} [logo]
 */

/**
 * Resolve the per-locale `jsonLD` defaults block from app.config for the active
 * i18n locale (base code, e.g. `de-DE` → `de`), falling back to the raw code
 * then the first defined locale. Always returns an object.
 *
 * @returns {JsonLdLocaleBlock}
 */
export function siteJsonLd() {
  const appConfig = useAppConfig() as any
  const block = appConfig?.jsonLD
  if (!block || typeof block !== 'object') return {}
  let code: string | undefined
  try {
    code = (useNuxtApp() as any).$i18n?.locale?.value
  } catch {
    code = undefined
  }
  const base = `${code || ''}`.split('-')[0]
  return block[base] || block[code as string] || block[Object.keys(block)[0]] || {}
}

/**
 * Register the global Organization + WebSite schema.org nodes from the `jsonLD`
 * config block. Call once, from app.vue. SSR-safe (useSchemaOrg renders on the
 * server). Per-page nodes (defineArticle/defineWebPage) are added separately in
 * content pages and merge into the same @graph.
 *
 * @returns {void}
 */
export function useSiteSchema() {
  const d = siteJsonLd()
  const appConfig = useAppConfig() as any
  const site = useSiteConfig()                       // from nuxt-site-config (url/name)
  const siteUrl = `${site?.url || ''}`.replace(/\/+$/, '')

  const nodes: any[] = []

  // Organization — only when we actually have a name (else skip, stays neutral).
  const orgName = d.organisation || appConfig?.company?.legal || appConfig?.company?.name
  if (orgName) {
    const logoPath = d.logo?.path || appConfig?.company?.ogImage
    nodes.push(defineOrganization({
      name: orgName,
      ...(logoPath ? { logo: absoluteSiteUrl(logoPath, siteUrl) } : {}),
      ...(Array.isArray(d.sameAs) && d.sameAs.length ? { sameAs: d.sameAs } : {}),
    }))
  }

  // WebSite — name from config or site.name; description optional.
  const siteName = d.websiteName || site?.name
  if (siteName) {
    nodes.push(defineWebSite({
      name: siteName,
      ...(d.websiteDesc ? { description: d.websiteDesc } : {}),
      ...(d.inLanguage ? { inLanguage: d.inLanguage } : {}),
    }))
  }

  if (nodes.length) useSchemaOrg(nodes)
}

/**
 * Make a possibly-relative path absolute against the site URL. Absolute
 * (`http(s)://…`) inputs pass through unchanged.
 * @param {string} url
 * @param {string} siteUrl  Base URL without trailing slash.
 * @returns {string}
 */
function absoluteSiteUrl(url: string, siteUrl: string): string {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  return `${siteUrl}${url.startsWith('/') ? url : `/${url}`}`
}
