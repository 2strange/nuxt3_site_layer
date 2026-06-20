# nuxt3_site_layer

Minimaler **Nuxt 3 Layer für statische Marketing-/Produkt-Seiten**. Bringt den
präsentationalen Haus-Stil mit — **ohne** Auth/JWT, Pinia-Auth-Store, API-Client
oder Editor. Schwester des vollen [`nuxt3_layer`](../nuxt3_layer), der die App-Seite
(Auth/API/Stores) abdeckt.

> **Stand (2026-05-27):** Public GitHub-Repo
> [`github.com/2strange/nuxt3_site_layer`](https://github.com/2strange/nuxt3_site_layer)
> (Branch `main` = stabil, `claude` = Claude-getriebene Änderungen). Konsumieren
> lokal via Sibling-Pfad oder remote via `extends: ['github:2strange/nuxt3_site_layer#main']`.

## Was drin ist

- **Vuetify 3** via offizielles **`vuetify-nuxt-module`** (`nuxt.config.ts` →
  `modules` + `vuetify.vuetifyOptions`) — übernimmt createVuetify, Auto-Import/
  Treeshaking und die **korrekte SSR-Style-Emission** beim Prerender.
- **i18n** (`@nuxtjs/i18n`, de Default ohne Prefix / en unter `/en`) + `LanguageSwitcher`.
- **@nuxt/content** für versioniertes Markdown (kein CMS).
- **SEO** (seit v0.2.0) via **`@nuxtjs/seo`**: Sitemap (+ i18n-hreflang), dynamische
  OG-Images (neutrales Default-Template + Live-Preview), schema.org (Organization/
  WebSite aus Config), robots — zero-config mit neutralen Defaults. Siehe §SEO.
- Base-SCSS (`assets/styles/*`), `error.vue`, minimales `layouts/default.vue`,
  `app.config.ts` (Firmendaten- + `jsonLD`-SEO-Defaults).

## Was bewusst NICHT drin ist

Auth, JWT, Pinia-Auth-Store, API-Client, RichText-Editor, Tracking/Analytics.
Eine Marketing-Seite braucht das nicht (Datensparsamkeit).

## Verwenden

```ts
// nuxt.config.ts des Projekts
export default defineNuxtConfig({
  extends: ['../nuxt3_site_layer'],   // lokal; oder remote: ['github:2strange/nuxt3_site_layer#main']
  devServer: { port: 3003 },
  runtimeConfig: { public: { appName: 'Meine App', appUrl: 'https://app.example.com', contactMail: 'info@example.com' } },
})
```

Das Projekt braucht die Layer-Dependencies (vuetify, vuetify-nuxt-module,
@nuxt/content, @nuxtjs/i18n, @mdi/font, vue, vue-router) in seiner eigenen
`package.json` — siehe hiesige
`package.json`. Eigene `pages/`, `content/<locale>/`, `locales/{de,en}.json`,
`layouts/default.vue` und `app.config.ts` **überschreiben/mergen** mit dem Layer.

## SEO (`@nuxtjs/seo`) — seit v0.2.0

Der Site-Layer bringt **moderne, ergebnis-starke SEO** für statische/Content-Seiten:
**Sitemap**, **dynamische OG-Images** (+ Preview), **schema.org** und **robots** —
über das All-in-one-Modul [`@nuxtjs/seo`](https://nuxtseo.com) (bündelt
`@nuxtjs/sitemap`, `nuxt-og-image`, `nuxt-schema-org`, `@nuxtjs/robots`,
`nuxt-seo-utils`, `nuxt-site-config`, `nuxt-link-checker`).

> **Bewusster Gegenpol zum App-Layer:** Der `nuxt3_layer` (App-Seite) macht SEO
> **lean** ohne extra Runtime-Dep (`useSeo`/`useJsonLd` via `useHead`). Hier — bei
> reinen Static-/Marketing-Seiten — ist der volle `@nuxtjs/seo`-Stack richtig:
> Sitemap/OG-Image/Schema sind genau das, wovon diese Seiten leben.

Alles läuft **zero-config mit neutralen Defaults**: ein frisch konsumierender
Layer liefert valide (leere) SEO-Strukturen; echte Werte kommen aus deinem
Projekt. **Nichts Marken-Spezifisches steckt im Layer.**

### Was automatisch passiert

- **Sitemap** (`/sitemap.xml`) aus deinen Routen + `@nuxt/content`, inkl.
  **i18n-hreflang-Alternates** (de ohne Prefix, en unter `/en`) — zero-config.
- **robots.txt** generiert.
- **schema.org** `Organization` + `WebSite` global aus dem `jsonLD`-Config-Block
  (s.u.), via `composables/useSiteSchema.ts` in `app.vue`.
- **OG-Image** site-weit: jede Seite bekommt ein 1200×630-Bild aus der neutralen
  Default-Template-Komponente `components/OgImage/Default.satori.vue`.

### Consumer-Setup (3 Schritte)

**1. `site.url`/`site.name` setzen** — am einfachsten über die Env-Keys, die du für
`appUrl`/`appName` ohnehin setzt (der Layer brückt sie auf nuxt-site-config):

```bash
NUXT_PUBLIC_APP_URL=https://example.com
NUXT_PUBLIC_APP_NAME="My App"
# alternativ die Modul-eigenen: NUXT_SITE_URL / NUXT_SITE_NAME (gewinnen)
```

oder explizit im Projekt-`nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  extends: ['../nuxt3_site_layer'],
  site: { url: 'https://example.com', name: 'My App', description: '…' },
})
```

**2. `jsonLD`-Defaults pflegen** (per Locale) im Projekt-`app.config.ts` — gleiche
Shape wie im App-Layer:

```ts
export default defineAppConfig({
  company: { name: 'My Company', legal: 'My Company GmbH', ogImage: '/og-default.png' },
  jsonLD: {
    de: {
      defaultTitle: 'My App — Claim', defaultDesc: 'Standard-Beschreibung.',
      websiteName: 'My App', websiteDesc: 'Was die Seite ist.',
      organisation: 'My Company GmbH', inLanguage: 'de-DE',
      sameAs: ['https://www.linkedin.com/company/…'],
      logo: { path: '/logo.png', width: 512, height: 512, caption: 'My Company' },
    },
    en: { /* … */ },
  },
})
```

**3. OG-Image branden** (optional): die Default-Template-Komponente überschreiben,
indem du im Projekt eine eigene `components/OgImage/Default.satori.vue` anlegst
(eigene Farben/Logo/Font). Bis dahin greift das neutrale Layer-Template.

> **Satori-Hinweis:** OG-Templates rendern über **Satori** (CSS-Subset): jeder
> Container braucht `display:flex`, keine externen Fonts/CDNs, kein CSS-Grid.

### Per-Artikel: dynamisches Schema + OG-Bild (Content-Seiten)

Das ist der „dw-zeitung"-Effekt — **reaktiv, typed, per-Content**. In einer
Content-/Artikel-Page:

```vue
<script setup>
const { path } = useRoute()
const { data: doc } = await useAsyncData(path, () => queryContent(path).findOne())

// Title/Description/OG-Meta:
useSeoMeta({
  title: () => doc.value?.title,
  description: () => doc.value?.description,
})

// Per-Artikel OG-Bild (überschreibt das site-weite Default-Template):
defineOgImage('Default', {
  title: doc.value?.title,
  description: doc.value?.description,
})

// Per-Artikel schema.org (merge't in den globalen @graph):
useSchemaOrg([
  defineArticle({
    headline: doc.value?.title,
    description: doc.value?.description,
    datePublished: doc.value?.date,
    dateModified: doc.value?.updated,
    image: doc.value?.ogImage,
  }),
])
</script>
```

`defineArticle`/`defineWebPage`/`useSchemaOrg`/`defineOgImage` sind von
`@nuxtjs/seo` auto-importiert (kein Import nötig).

## Theming: THEME_COLORS vs. variables.scss

Die Default-Farben existieren **bewusst doppelt** (bekanntes Duplikat, nicht
stillschweigend zusammenführen):

- **`nuxt.config.ts` → `THEME_COLORS`** = Quelle für das **Vuetify-Runtime-Theme**
  (alles, was Vuetify-Komponenten über `color="primary"` etc. einfärbt).
  Konsumprojekte überschreiben das via eigenem `vuetify.vuetifyOptions.theme`.
- **`assets/styles/variables.scss` → `$brand-primary`/`$brand-secondary`** = Quelle
  für **eigenes SCSS-Styling** (Compile-Zeit). Konsumprojekte überschreiben die
  Datei komplett mit einer eigenen `assets/styles/variables.scss`.

Wer Default-Farben im Layer ändert, hält **beide Stellen synchron**.

## Konventionen

- **Vuetify soweit möglich**, Layout mit `v-container`/`v-row`/`v-col` — **keine**
  alten `.section`/`.corset`-Helper.
- HTML/Vue-Tags kompakt auf einer Zeile.
- **Kein Tracking, keine externen Fonts/CDNs.** Einziges Cookie: `i18n_redirected`.
