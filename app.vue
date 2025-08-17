<script setup lang="ts">
const route = useRoute();

// SSR 안전하게 게임별 테마 스위칭 (tokens.css에서 :root[data-game] 사용)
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
