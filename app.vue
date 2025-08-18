<script setup lang="ts">
const route = useRoute();

watchEffect(() => {
  useHead({
    htmlAttrs: { "data-game": (route.params.gameId as string) || "default" },
  });
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
