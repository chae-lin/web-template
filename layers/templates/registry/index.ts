import component01 from "../components/template01/component01.vue";
import component02 from "../components/template01/component02.vue";

export const templateRegistry = {
  Component01: { component: component01 },
  Component02: { component: component02 },
} as const;

export type TemplateKey = keyof typeof templateRegistry;
