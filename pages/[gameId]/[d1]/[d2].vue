<script setup lang="ts">
const r = useRoute();
const pageData = await usePageData({
  gameId: r.params.gameId as string,
  d1: r.params.d1 as string,
  d2: r.params.d2 as string | undefined,
});

const layout = pageData.meta?.layout ?? "default";
setPageLayout(layout);

useSeoMeta({
  title: pageData.meta?.title ?? "",
  description: pageData.meta?.description ?? "",
});
</script>

<template>
  <PageRenderer :sections="pageData.sections" />
</template>
