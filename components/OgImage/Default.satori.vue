<!--
  Neutral default OpenGraph-image template (1200×630) for the site-layer.
  Rendered by nuxt-og-image via Satori. NEUTRAL + brand-less ON PURPOSE — it's a
  placeholder so every page ships a valid OG card out-of-the-box; consuming
  projects rebrand it by overriding this file (same path) with their own design
  (colors, logo, fonts). Nothing project-specific is hardcoded here.

  Props: `title`/`description` are auto-filled by nuxt-og-image from the page's
  resolved SEO meta (or pass them via `defineOgImageComponent('Default', { title, … })`);
  `siteName` defaults to the site config name.

  ⚠️ Satori renders a SUBSET of CSS: every container needs `display: flex`,
  dimensions are explicit, no external fonts/CDNs, no CSS grid. Keep it simple.
-->
<script setup>
const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  siteName: { type: String, default: '' },
})

// Fall back to the site config name when no siteName prop is given.
const site = useSiteConfig()
const brand = props.siteName || site?.name || ''
</script>

<template>
  <div style="width: 1200px; height: 630px; display: flex; flex-direction: column; justify-content: space-between; padding: 80px; background-color: #f5f5f5; color: #1a1a1a; font-family: sans-serif;">
    <div style="display: flex; align-items: center; font-size: 30px; font-weight: 600; color: #555555;">{{ brand }}</div>
    <div style="display: flex; flex-direction: column;">
      <div style="display: flex; font-size: 64px; font-weight: 800; line-height: 1.15;">{{ title }}</div>
      <div v-if="description" style="display: flex; margin-top: 24px; font-size: 30px; color: #444444; line-height: 1.35;">{{ description }}</div>
    </div>
    <div style="display: flex; height: 10px; width: 160px; background-color: #1a1a1a;" />
  </div>
</template>
