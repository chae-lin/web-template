<script setup lang="ts">
import { useTemplateRegistry } from "~/layers/templates/composables/useTemplateRegistry";
import type { SectionBlock } from "~/types/page";

const props = defineProps<{ page: any; sections: SectionBlock[] }>();
const registry = useTemplateRegistry();
</script>

<template>
  <section v-for="(block, i) in sections" :key="block.key ?? i">
    <component :is="registry[block.type]?.component" v-bind="block.props" />
  </section>
</template>

<style scoped>
section {
  padding: 40px 0;
}
</style>
