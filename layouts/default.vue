<!-- Minimaler Default-Shell für Site-Layer-Projekte. Projekte überschreiben dieses
     Layout (gleicher Dateiname) mit ihrer eigenen Marketing-Nav/Footer. -->
<template>
  <v-app>
    <v-app-bar color="primary" density="comfortable" flat>
      <v-container class="d-flex align-center py-0">
        <v-app-bar-title>
          <NuxtLink :to="localePath('/')" class="text-white text-decoration-none font-weight-bold">{{ appName }}</NuxtLink>
        </v-app-bar-title>
        <v-spacer />
        <LanguageSwitcher />
      </v-container>
    </v-app-bar>
    <v-main><slot /></v-main>
  </v-app>
</template>

<script setup>
const appName = useRuntimeConfig().public.appName
const localePath = useLocalePath()
</script>
