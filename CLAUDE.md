# nuxt3_site_layer – Coding Rules

Geteilter **Nuxt-3-Layer für statische Marketing-/Produkt-Seiten**. Wird via
`extends: ['../nuxt3_site_layer']` eingebunden. Siehe `README.md` für die Übersicht.

## Environment

- **Vue 3** (Composition API, `<script setup>`), **Nuxt 3**, **Vuetify 3**
- **@nuxtjs/i18n** (de Default ohne Prefix, en unter `/en`), **@nuxtjs/seo** (Sitemap/OG/schema.org/robots)
- **IMPORTANT:** Nuxt **3** — keine Vue-2/Nuxt-2/Vuetify-2-Syntax.

## Abgrenzung (Kernpunkt)

Dieser Layer ist **bewusst minimal**: nur Präsentation. **Kein** Auth/JWT, **kein**
Pinia-Auth-Store, **kein** API-Client, **kein** Editor, **kein** Tracking, **kein CMS**.
Wer Auth/API braucht, nimmt den vollen `../nuxt3_layer`. Wer eine reine
Marketing-/Landing-Seite baut, nimmt diesen hier.

Seit **v0.3.0** ist **`@nuxt/content` NICHT mehr im Layer** — der Layer nutzte es nie
selbst, erzwang es aber auf alle Consumer (und schleppte via `@vueuse/head` das alte
`@unhead/vue@1` herein, das mit `@nuxtjs/seo` kollidierte). Wer Markdown-Content will,
nimmt `@nuxt/content` in die **eigenen** `dependencies` + `modules` + den `content`-
Config-Block auf — und steuert damit seine eigene Version (v2 **oder** v3).

## Was der Layer liefert

- **Vuetify 3 via offizielles `vuetify-nuxt-module`** (`nuxt.config.ts` → `modules`
  + `vuetify.vuetifyOptions`): übernimmt createVuetify, Auto-Import/Treeshaking UND
  die korrekte SSR-Style-Emission beim Prerender (kein handgerolltes
  vite-plugin-vuetify + createVuetify-Plugin mehr). Theme = neutrale Platzhalter,
  default `light` — Apps überschreiben via eigenem `vuetify.vuetifyOptions.theme`.
- i18n-Setup + `components/LanguageSwitcher.vue`.
- **SEO via `@nuxtjs/seo`** (seit v0.2.0): Sitemap (+i18n-hreflang), dynamische
  OG-Images, schema.org, robots. ⚠️ `@nuxtjs/i18n` **vor** `@nuxtjs/seo` in
  `modules` (Pflicht für die nuxt-site-config-i18n-Integration). `site.{url,name}`
  neutral, gebrückt auf `NUXT_PUBLIC_APP_URL/-_NAME`. schema.org-Defaults aus dem
  per-Locale **`jsonLD`-Block** in `app.config.ts` (gleiche Shape wie App-Layer) →
  `composables/useSiteSchema.ts` (in `app.vue`). OG-Default-Template
  `components/OgImage/Default.satori.vue` (neutral, Satori, site-weit via
  `defineOgImageComponent('Default')` in `app.vue`). **Gegenpol zum lean App-Layer** — hier
  ist der volle Stack gewollt (Static-/Marketing-Seiten). Details: README §SEO.
- `assets/styles/{variables,app}.scss`, `error.vue`, minimales `layouts/default.vue`,
  `app.config.ts` (Firmendaten- + `jsonLD`-SEO-Defaults).

## Regeln für konsumierende Projekte

- **Config frei von projektspezifischen Werten halten** ist Sache des Layers — App-Name,
  URL, Port, Markenfarben, Firmendaten gehören ins Projekt (`runtimeConfig`/`app.config.ts`).
- Eigene Dateien mit gleichem Pfad **überschreiben** die des Layers (ganz, kein Teil-Merge);
  Ausnahme: `locales/*.json` und `app.config.ts` werden **gemergt** (Projekt gewinnt).
- **Vuetify soweit möglich**, Layout mit `v-container`/`v-row`/`v-col` — **keine** alten
  `.section`/`.corset`-Helper.
- HTML/Vue-Tags **kompakt auf einer Zeile**.
- **Bei Design-/Farb-/Layout-Entscheidungen nachfragen** — Vorschlag mit Begründung,
  nicht stillschweigend festlegen.

## Workflow

- **Server NIE selbst (neu)starten** — der User startet `npm run dev` selbst.
  `npm install` ist ok.
- Kommunikation auf Deutsch.
