// Minimaler Nuxt-3-Layer für STATISCHE Marketing-/Produkt-Seiten.
// Bringt den präsentationalen Haus-Stil OHNE Auth/JWT/Pinia-Auth/API-Client/Editor:
// Vuetify 3 (via offiziellem vuetify-nuxt-module), i18n (de Default / en),
// @nuxt/content, LanguageSwitcher, Base-Styles, error.vue.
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

  // Vuetify 3 via OFFIZIELLES Modul. Ersetzt das frühere handgerollte Setup
  // (vite-plugin-vuetify-Hook + manuelles createVuetify-Plugin), das beim
  // SSR/Prerender Vuetifys globale main.sass (.v-application font-family + Grid/
  // Utilities) NICHT ins ausgelieferte CSS emittierte → ungestylte (Serif)
  // Static-Builds. Das Modul macht die SSR-Style-Emission korrekt out-of-the-box
  // (Auto-Import/Treeshaking inklusive).
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
    'vuetify-nuxt-module',
  ],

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

  // Markdown-Inhalte (kein CMS) — content/ liegt im konsumierenden Projekt.
  content: {
    locales: ['de', 'en'],
    defaultLocale: 'de',
  },

  typescript: { strict: false },
})
