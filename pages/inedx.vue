<script setup lang="ts">
const gameId = useRoute().params.gameId as string;
const { page, sections } = await usePageData({ gameId });
useSeoMeta({
  title: page.meta?.title ?? `${gameId} | Site`,
  description: page.meta?.desc ?? "",
});
</script>

<template><PageRenderer :page="page" :sections="sections" /></template>
