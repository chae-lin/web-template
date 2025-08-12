<script setup lang="ts">
import { useTemplateRegistry } from "~/layers/templates/composables/useTemplateRegistry";
import type { SectionBlock } from "~/types/page";
const props = defineProps<{ page: any; sections: SectionBlock[] }>();
const registry = useTemplateRegistry();
</script>

<template>
  <main>
    <SectionHost v-for="(block, i) in sections" :key="block.key ?? i">
      <component :is="registry[block.type]?.component" v-bind="block.props" />
    </SectionHost>
  </main>
</template>

<style scoped>
main {
  display: block;
}
</style>
