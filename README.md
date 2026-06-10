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
- Base-SCSS (`assets/styles/*`), `error.vue`, minimales `layouts/default.vue`,
  `app.config.ts` (Firmendaten-Defaults).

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
