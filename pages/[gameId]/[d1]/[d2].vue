<script setup lang="ts">
const r = useRoute();
const { page, sections } = await usePageData({
  gameId: r.params.gameId as string,
  d1: r.params.d1 as string,
  d2: r.params.d2 as string | undefined,
});

const layout = page.meta?.layout ?? "default";
setPageLayout(layout);

useSeoMeta({
  title:
    page.meta?.title ?? `${r.params.gameId} | ${r.params.d1}/${r.params.d2}`,
  description: page.meta?.desc ?? "",
});
</script>

<template>
  <PageRenderer :page="page" :sections="sections" />
</template>
