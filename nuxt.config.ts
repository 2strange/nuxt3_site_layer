import { createResolver } from '@nuxt/kit'

// Minimaler Nuxt-3-Layer für STATISCHE Marketing-/Produkt-Seiten.
// Bringt den präsentationalen Haus-Stil OHNE Auth/JWT/Pinia-Auth/API-Client/Editor:
// Vuetify 3 (inkl. createVuetify-Plugin!), i18n (de Default / en), @nuxt/content,
// LanguageSwitcher, Base-Styles, error.vue.
// Einbinden via `extends: ['../nuxt3_site_layer']` in der nuxt.config des Projekts.
//
// WICHTIG: frei von projektspezifischen Werten (URL, App-Name, Port) halten — die
// kommen im konsumierenden Projekt via runtimeConfig / app.config.
const { resolve } = createResolver(import.meta.url)

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',

  // Vuetify 3 wie im Haus-Stil: Auto-Import/Treeshaking via vite-plugin-vuetify,
  // Instanziierung via plugins/vuetify.ts (createVuetify).
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', async (config) => {
        const vuetify = (await import('vite-plugin-vuetify')).default
        config.plugins = config.plugins || []
        config.plugins.push(vuetify({ autoImport: true, styles: { configFile: resolve('./assets/styles/vuetify.scss') } }))
      })
    },
  ],

  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
    '~/assets/styles/app.scss',
  ],

  build: { transpile: ['vuetify'] },
  vite: { ssr: { noExternal: ['vuetify'] } },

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
