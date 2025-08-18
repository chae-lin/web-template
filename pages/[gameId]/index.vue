<script setup lang="ts">
const r = useRoute();
const pageData = await usePageData({
  gameId: r.params.gameId as string,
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
