<template>
  <v-app>
    <v-main>
      <v-container class="py-16 text-center" style="max-width: 480px;">
        <h1 class="text-h3 mb-4">{{ error.statusCode }}</h1>
        <p class="text-h6 mb-6">{{ message }}</p>
        <v-btn color="primary" @click="handleError">Zur Startseite</v-btn>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
const props = defineProps({ error: Object })
const message = computed(() => {
  if (props.error?.statusCode === 404) return 'Seite nicht gefunden'
  return props.error?.message || 'Ein Fehler ist aufgetreten'
})
function handleError() { clearError({ redirect: '/' }) }
</script>
