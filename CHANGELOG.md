# Changelog

Alle nennenswerten Änderungen am Layer. Konsumprojekte pinnen am besten auf den
jeweiligen Release-Tag (`extends: ['github:2strange/nuxt3_site_layer#v0.1.2']`).

## v0.3.1 — 2026-11-22

- **fix (OG-Image, SSR 500):** `app.vue` rief `defineOgImage('Default')`. Seit
  nuxt-og-image 5 (über `@nuxtjs/seo` ~3.1) nimmt `defineOgImage` ein Options-Objekt,
  der String führte zu SSR 500 `Cannot create property 'emojis' on string 'Default'`.
  Jetzt `defineOgImageComponent('Default')`; README-Beispiel ebenso. (Fund KeyHub-Bob
  beim neuen Consumer matzdorf-website.)
- **docs:** README-Abschnitt zu `assets/styles/app.scss`: das Projekt braucht eine eigene
  Datei (`~` in der Layer-Config zeigt aufs Projekt).

## v0.3.0 — 2026-06-20

**BREAKING (CMS raus): `@nuxt/content` aus dem Layer entfernt.** Der Layer nutzte
`@nuxt/content` selbst nie (kein `content/`, kein `queryContent`), erzwang es aber
auf jeden Consumer — und zog dabei über `@vueuse/head` das alte `@unhead/vue@1`
herein. Das kollidierte mit dem in v0.2.0 ergänzten `@nuxtjs/seo` (dessen
`nuxt-og-image`/`nuxt-schema-org` `@unhead/vue@2` brauchen, das Nuxt 3.21 ohnehin
schon mitbringt). Entfernen löst den Konflikt **an der Wurzel** — kein
`@nuxtjs/seo`-Downgrade nötig.

- **breaking:** `@nuxt/content` aus `dependencies`, `modules` und dem `content`-
  Config-Block entfernt. **Migration für Consumer mit Markdown-Content:**
  `@nuxt/content` in die **eigene** `package.json` + `modules` aufnehmen und den
  `content`-Block (bzw. bei v3 `content.config.ts`) selbst setzen. Vorteil: jedes
  Projekt steuert seine **eigene** Content-Version (v2 oder v3) — die bisher vom
  Layer erzwungene v2 entfällt (behebt u.a. die v2/v3-Kollision bei Consumern, die
  schon auf v3 sind, z.B. validlearn).
- **fix (dep-pin):** `@nuxtjs/seo` von `^3.0.0` auf **`~3.1.0`** gepinnt. `3.1.0`
  ist die **letzte 3.x-Linie auf Nuxt 3 / `@nuxt/kit@^3`**; ab `3.2.0` verlangt das
  Modul `@nuxt/kit@^4` (= Nuxt 4). Die moderne SEO (og-image@5/schema-org@5,
  dynamische Satori-OG) bleibt vollständig erhalten. Beim späteren Wechsel des
  Layers auf Nuxt 4 dann auf `@nuxtjs/seo@3.4+`/`5.x` hochziehen.

## v0.2.0 — 2026-06-20

**SEO via `@nuxtjs/seo`** — der Site-Layer (statische Marketing-/Produkt-Seiten)
bekommt moderne, ergebnis-starke SEO: Sitemap, dynamische OG-Images, schema.org
und robots. Bewusster Gegenpol zum lean App-Layer (`nuxt3_layer`): hier **darf**
das Modul samt Sub-Modulen rein, weil Static/Content-Seiten genau davon leben.
Additiv + Zero-Config: bestehende Consumer ohne SEO-Daten bekommen valide,
neutrale Defaults, sonst null Bruch. (Branch `claude`.)

- **feat:** `@nuxtjs/seo@^3.0.0` als Modul verdrahtet (Nuxt-3.16+-kompatibel;
  bündelt `@nuxtjs/sitemap` + `nuxt-og-image` + `nuxt-schema-org` +
  `@nuxtjs/robots` + `nuxt-seo-utils` + `nuxt-site-config` + `nuxt-link-checker`).
  ⚠️ **Modul-Reihenfolge:** `@nuxtjs/i18n` steht **vor** `@nuxtjs/seo` (nötig für
  die hreflang-/per-Locale-Integration von nuxt-site-config).
- **feat (Sitemap + Robots):** zero-config aus Routen + `@nuxt/content`; i18n-
  **hreflang-Alternates** automatisch (de Default ohne Prefix, en unter `/en`).
- **feat (site config, neutral):** `site.{url,name}` als Single-Source-of-Truth,
  **gebrückt** auf die schon vorhandenen Layer-Keys (`NUXT_PUBLIC_APP_URL`/
  `-_NAME` → `site.url`/`site.name`) → Zero-Config-Drop-in, kein neuer Key nötig.
  Explizites `NUXT_SITE_URL`/eigener `site`-Block gewinnt (Precedence).
- **feat (OG-Image, dynamisch + Preview):** neutrale Default-Template-Komponente
  `components/OgImage/Default.satori.vue` (brand-los, 1200×630, Platzhalter —
  Consumer rebrandet via Override). Site-weit gesetzt via `defineOgImage('Default')`
  in `app.vue` → **jede** Seite kriegt ein OG-Bild; Pages überschreiben per-Page.
  Dev-Preview/Playground vom og-image-Modul aktiv.
- **feat (schema.org, config-getrieben):** neuer **per-Locale `jsonLD`-Block** in
  `app.config.ts` (SELBE neutrale Shape wie der App-Layer, für Konsistenz) —
  `defaultTitle`/`defaultDesc`/`websiteName`/`websiteDesc`/`organisation`/
  `inLanguage`/`sameAs`/`logo` + `company.ogImage`. `composables/useSiteSchema.ts`
  liest den Block (aktive Locale) und emittiert globale `Organization`+`WebSite`-
  Nodes via `useSchemaOrg`, aufgerufen in `app.vue`. Content-Seiten setzen
  per-Artikel `useSchemaOrg([defineArticle(...)])` reaktiv (typed; nicht im Layer).
- **docs:** README §SEO (was drin ist + Consumer-Setup in 3 Schritten +
  per-Artikel-Schema/OG-Bild), CLAUDE.md-Abschnitt.
- **deps:** `@nuxtjs/seo` in `dependencies`. *(Install + echter Build-/OG-Verify =
  Austin/Tim — der Layer wurde nicht selbst gebaut, kein dev-Server.)*

## v0.1.3 — 2026-06-12

- **fix (Build-Blocker):** Konsumenten-Build brach bei `nuxt prepare`/`nuxt generate`
  mit `TSConfckParseError: failed to resolve "extends":"./.nuxt/tsconfig.json" in
  nuxt3_site_layer/tsconfig.json`. Die Layer-`tsconfig.json` extended auf
  `./.nuxt/tsconfig.json`, das aber erst `nuxt prepare` erzeugt — frisch via
  `extends: ['github:2strange/nuxt3_site_layer#vX']` konsumiert fehlt es (auf
  GitHub = 404). Fix: minimaler **Fallback-Stub `.nuxt/tsconfig.json`**
  (`{ "compilerOptions": {} }`) eingecheckt, der das extends out-of-the-box
  auflösbar macht; `.gitignore` trackt nur diesen Stub (`!.nuxt/tsconfig.json`),
  der restliche `.nuxt/*` bleibt ignoriert. Lokales `nuxt prepare` (auch via
  `postinstall`) überschreibt den Stub mit dem echten generierten tsconfig →
  IDE/typecheck-Hints für Layer-Devs bleiben erhalten, kein Drift. Zero-Config.
- **fix:** `error.vue` auf `@nuxtjs/i18n` umgestellt — die bisher hartkodierten
  deutschen Texte („Seite nicht gefunden", „Ein Fehler ist aufgetreten",
  „Zur Startseite") kommen jetzt aus generischen Keys `errors.notFound`,
  `errors.generic`, `errors.backHome` in `locales/{de,en}.json` (de = bisherige
  Texte, en neu übersetzt). Zero-Config: Layer-Locales werden mit den
  Projekt-Locales gemergt, bestehende Konsumenten laufen unverändert weiter.
- **docs:** Bekanntes Duplikat `assets/styles/variables.scss` (SCSS-Brand-Variablen)
  vs. `THEME_COLORS` in `nuxt.config.ts` (Vuetify-Runtime-Theme) an beiden Stellen
  kommentiert + in der README erklärt (welche Quelle wofür gilt). Bewusst NICHT
  zusammengeführt.
- **docs:** dieses CHANGELOG angelegt (v0.1.0–v0.1.2 rekonstruiert).

## v0.1.2 — 2026-05-28

- **fix:** Vuetify-Setup auf das offizielle **`vuetify-nuxt-module`** migriert
  (`7eb19ef`). Das frühere handgerollte Setup (vite-plugin-vuetify-Hook +
  manuelles createVuetify-Plugin) emittierte beim SSR/Prerender Vuetifys globale
  Styles nicht ins ausgelieferte CSS → ungestylte (Serif) Static-Builds. Das
  Modul macht Auto-Import/Treeshaking UND die SSR-Style-Emission korrekt
  out-of-the-box.

## v0.1.1 — 2026-05-27

- **fix:** Vuetify `configFile` auf absoluten Pfad resolven (`e496f97`) —
  SSR-Style-Inlining funktioniert damit auch beim Konsum als github-Dependency.
- **fix:** `$body-font-family` als SCSS-Liste schreiben statt als single-quoted
  String (`056f078`).

## v0.1.0 — 2026-05-27 (untagged)

- Initial scaffold (`c28039d`): minimaler Nuxt-3-Layer für statische
  Marketing-/Produkt-Seiten — Vuetify 3, i18n (de/en) + `LanguageSwitcher`,
  `@nuxt/content`, Base-SCSS, `error.vue`, `layouts/default.vue`,
  `app.config.ts` (Firmendaten-Defaults). Bewusst OHNE Auth/API/Editor/Tracking.
- **chore:** Prep for public release (`65c9a0f`): `.env`/`dist` ignorieren,
  `package-lock.json` ergänzt, `github:`-extends in der README dokumentiert.
