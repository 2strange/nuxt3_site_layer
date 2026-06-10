<template>
  <v-app>
    <v-main>
      <v-container class="py-16 text-center" style="max-width: 480px;">
        <h1 class="text-h3 mb-4">{{ error.statusCode }}</h1>
        <p class="text-h6 mb-6">{{ message }}</p>
        <v-btn color="primary" @click="handleError">{{ t('errors.backHome') }}</v-btn>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
const props = defineProps({ error: Object })
const { t } = useI18n()
const message = computed(() => {
  if (props.error?.statusCode === 404) return t('errors.notFound')
  return props.error?.message || t('errors.generic')
})
function handleError() { clearError({ redirect: '/' }) }
</script>
