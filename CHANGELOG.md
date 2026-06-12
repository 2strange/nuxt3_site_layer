# Changelog

Alle nennenswerten Änderungen am Layer. Konsumprojekte pinnen am besten auf den
jeweiligen Release-Tag (`extends: ['github:2strange/nuxt3_site_layer#v0.1.2']`).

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
