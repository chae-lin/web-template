<script setup lang="ts">
import { setPageLayout } from "#imports";

const r = useRoute();
const { page, sections } = await usePageData({
  gameId: r.params.gameId as string,
});

const layout = page.meta?.layout ?? "default";
setPageLayout(layout);

useSeoMeta({
  title: page.meta?.title ?? `${r.params.gameId}`,
  description: page.meta?.desc ?? "",
});
</script>

<template>
  <PageRenderer :page="page" :sections="sections" />
</template>
