// Minimaler Nuxt-3-Layer für STATISCHE Marketing-/Produkt-Seiten.
// Bringt den präsentationalen Haus-Stil OHNE Auth/JWT/Pinia-Auth/API-Client/Editor:
// Vuetify 3 (via offiziellem vuetify-nuxt-module), i18n (de Default / en),
// LanguageSwitcher, Base-Styles, error.vue.
// Einbinden via `extends: ['../nuxt3_site_layer']` in der nuxt.config des Projekts.
//
// WICHTIG: frei von projektspezifischen Werten (URL, App-Name, Port, Brand-Farben)
// halten — die kommen im konsumierenden Projekt via runtimeConfig / app.config /
// eigenem vuetify-Theme-Override.

// Neutrale Default-Theme-Farben (Haus-Default, KEINE Brand-Palette). Konsumprojekte
// überschreiben das Theme app-seitig via eigenem `vuetify.vuetifyOptions.theme`.
//
// BEKANNTES DUPLIKAT (bewusst, NICHT stillschweigend auflösen): primary/secondary
// stehen auch als $brand-* in assets/styles/variables.scss. THEME_COLORS füttern
// das Vuetify-Runtime-Theme, die SCSS-Variablen gelten für eigenes SCSS-Styling
// (Compile-Zeit). Farb-Änderungen an beiden Stellen synchron halten — Details in
// der README („Theming: THEME_COLORS vs. variables.scss").
const THEME_COLORS = {
  primary: '#1976D2',
  secondary: '#FF8F00',
  accent: '#424242',
  info: '#26A69A',
  warning: '#FFC107',
  error: '#FF3D00',
  success: '#00E676',
}

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  // [pilot/nuxt4 — Stage 0a] Nuxt-4-Defaults früh opten (app/-srcDir, neue Daten-/
  // Head-Defaults) auf Nuxt 3.21, OHNE Versions-Bump — reine Voraufklärung.
  future: { compatibilityVersion: 4 },

  // Vuetify 3 via OFFIZIELLES Modul. Ersetzt das frühere handgerollte Setup
  // (vite-plugin-vuetify-Hook + manuelles createVuetify-Plugin), das beim
  // SSR/Prerender Vuetifys globale main.sass (.v-application font-family + Grid/
  // Utilities) NICHT ins ausgelieferte CSS emittierte → ungestylte (Serif)
  // Static-Builds. Das Modul macht die SSR-Style-Emission korrekt out-of-the-box
  // (Auto-Import/Treeshaking inklusive).
  // ⚠️ Reihenfolge: @nuxtjs/i18n MUSS vor @nuxtjs/seo stehen — nuxt-site-config
  // erkennt die i18n-Integration (hreflang-Alternates, per-Locale-URLs) nur, wenn
  // i18n vorher registriert ist.
  modules: [
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    'vuetify-nuxt-module',
  ],

  // --- SEO (@nuxtjs/seo: sitemap + og-image + schema-org + robots + seo-utils) ---
  // site = Single Source of Truth für nuxt-site-config (URL/Name in Sitemap, OG,
  // schema.org @ids). NEUTRAL: keine echten Werte hier. nuxt-site-config liest in
  // dieser Reihenfolge: CI-Env → dieser `site`-Key → runtimeConfig.public.site /
  // NUXT_SITE_* Env. Zero-Config-Bridge: wir spiegeln die Layer-Env-Keys
  // (NUXT_PUBLIC_APP_URL/-_NAME, die Konsumenten ohnehin für appUrl/appName setzen)
  // auf site.url/site.name. Ein explizites NUXT_SITE_URL bzw. ein eigener `site`-
  // Block im Projekt gewinnt (höhere Precedence). Build-Zeit-Eval, daher process.env.
  site: {
    url: process.env.NUXT_SITE_URL || process.env.NUXT_PUBLIC_APP_URL || '',
    name: process.env.NUXT_SITE_NAME || process.env.NUXT_PUBLIC_APP_NAME || '',
  },

  // Sitemap + Robots laufen zero-config (Routen + i18n-hreflang automatisch).
  // nuxt-og-image: Default-Template-Komponente liegt in
  // components/OgImage/Default.satori.vue, site-weit gesetzt in app.vue.
  ogImage: {
    defaults: { width: 1200, height: 630 },
  },

  vuetify: {
    vuetifyOptions: {
      icons: { defaultSet: 'mdi' },
      theme: {
        defaultTheme: 'light',
        themes: {
          light: { dark: false, colors: THEME_COLORS },
          dark:  { dark: true,  colors: THEME_COLORS },
        },
      },
    },
  },

  css: [
    '@mdi/font/css/materialdesignicons.css',
    '~/assets/styles/app.scss',
  ],

  // Generische Defaults — Projekte MÜSSEN appName/appUrl/contactMail überschreiben.
  runtimeConfig: {
    public: {
      appName: 'App',
      appUrl: '',
      contactMail: '',
    },
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'de',
    locales: [
      { code: 'de', name: 'Deutsch', file: 'de.json' },
      { code: 'en', name: 'English', file: 'en.json' },
    ],
    restructureDir: false,
    langDir: 'locales',
    detectBrowserLanguage: { useCookie: true, cookieKey: 'i18n_redirected', redirectOn: 'root' },
  },

  typescript: { strict: false },
})
