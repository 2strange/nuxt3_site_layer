# nuxt3_site_layer

Minimaler **Nuxt 3 Layer für statische Marketing-/Produkt-Seiten**. Bringt den
präsentationalen Haus-Stil mit — **ohne** Auth/JWT, Pinia-Auth-Store, API-Client
oder Editor. Schwester des vollen [`nuxt3_layer`](../nuxt3_layer), der die App-Seite
(Auth/API/Stores) abdeckt.

## Was drin ist

- **Vuetify 3** inkl. `plugins/vuetify.ts` (`createVuetify`) — verhindert den
  Klassiker „[Vuetify] Could not find defaults instance".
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
  extends: ['../nuxt3_site_layer'],
  devServer: { port: 3003 },
  runtimeConfig: { public: { appName: 'Meine App', appUrl: 'https://app.example.com', contactMail: 'info@example.com' } },
})
```

Das Projekt braucht die Layer-Dependencies (vuetify, @nuxt/content, @nuxtjs/i18n,
@mdi/font, vue, vue-router) in seiner eigenen `package.json` — siehe hiesige
`package.json`. Eigene `pages/`, `content/<locale>/`, `locales/{de,en}.json`,
`layouts/default.vue` und `app.config.ts` **überschreiben/mergen** mit dem Layer.

## Konventionen

- **Vuetify soweit möglich**, Layout mit `v-container`/`v-row`/`v-col` — **keine**
  alten `.section`/`.corset`-Helper.
- HTML/Vue-Tags kompakt auf einer Zeile.
- **Kein Tracking, keine externen Fonts/CDNs.** Einziges Cookie: `i18n_redirected`.
