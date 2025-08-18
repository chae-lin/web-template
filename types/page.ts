import type { TemplateKey } from "~/layers/templates/registry";

export type SectionBlock<T = any> = {
  key?: string;
  type: TemplateKey; // string → TemplateKey
  props: T;
};

export type PageDocument = {
  gameId: string;
  route: { d1?: string; d2?: string };
  meta?: {
    title?: string;
    description?: string;
    ogImage?: string;
    layout?: "default" | "promotion";
  };
  sections: SectionBlock[];
};
