// Statische Build-Time-Defaults (Firmendaten für Impressum/Footer etc.).
// Konsumierende Projekte überschreiben via eigenem app.config.ts (Nuxt deep-merge).
export default defineAppConfig({
  company: { name: '', legal: '', short: '', street: '', zipcode: '', city: '', fon: '', mail: '' },
  mails: { contact: '', legal: '' },
  locales: { de: 'Deutsch', en: 'English' },
})
