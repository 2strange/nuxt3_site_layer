<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
// Global SEO defaults for every route:
//  - schema.org Organization + WebSite from the app.config `jsonLD` block
//  - a site-wide default OG image (neutral template; pages override per-page).
// Both are driven by consumer config — nothing brand-specific lives here.
useSiteSchema()
defineOgImageComponent('Default')
</script>
