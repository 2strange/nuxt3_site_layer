// Statische Build-Time-Defaults (Firmendaten für Impressum/Footer etc.).
// Konsumierende Projekte überschreiben via eigenem app.config.ts (Nuxt deep-merge).
export default defineAppConfig({
  // `ogImage` = default OpenGraph-Bild-Pfad (root-relativ wie `/og-default.png`
  // oder absolut). Wird vom OG-Image-Default genutzt, wenn eine Seite keins setzt.
  company: { name: '', legal: '', short: '', street: '', zipcode: '', city: '', fon: '', mail: '', ogImage: '' },
  mails: { contact: '', legal: '' },
  locales: { de: 'Deutsch', en: 'English' },

  // SEO / schema.org-Defaults — gelesen vom Layer-Plugin (plugins/schema-org.ts),
  // das daraus die globalen Organization/WebSite-Nodes baut, sowie vom OG-Image-
  // Default. **Per-Locale** (i18n-Code `de`/`en`/…), NEUTRALE Placeholder. SELBE
  // Shape wie im App-Layer (`nuxt3_layer`) — bewusst, für Konsistenz zwischen den
  // beiden Layern. Konsumprojekte überschreiben Block/Keys/Locale via eigenem
  // app.config.ts. Nichts Marken-Spezifisches gehört in den Layer.
  //
  // Per-Locale-Shape:
  //   defaultTitle  — Fallback-<title> / og:title
  //   defaultDesc   — Fallback-(og:)description
  //   websiteName   — schema.org WebSite.name
  //   websiteDesc   — schema.org WebSite.description
  //   organisation  — schema.org Organization.name
  //   inLanguage    — BCP-47-Tag für WebSite/WebPage/OG-Locale
  //   sameAs        — Organization.sameAs Profil-URLs
  //   logo          — { path, width, height, caption } für die Organization-Logo-
  //                    ImageObject; `path` root-relativ (mit site.url geprefixt) oder
  //                    absolut. Dient zugleich als Default-og:image-Fallback.
  jsonLD: {
    de: {
      defaultTitle: '',
      defaultDesc: '',
      websiteName: '',
      websiteDesc: '',
      organisation: '',
      inLanguage: 'de-DE',
      sameAs: [] as string[],
      logo: { path: '', width: 0, height: 0, caption: '' },
    },
    en: {
      defaultTitle: '',
      defaultDesc: '',
      websiteName: '',
      websiteDesc: '',
      organisation: '',
      inLanguage: 'en-US',
      sameAs: [] as string[],
      logo: { path: '', width: 0, height: 0, caption: '' },
    },
  },
})
