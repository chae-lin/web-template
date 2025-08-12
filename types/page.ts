export type SectionBlock<T = any> = {
  key?: string
  type: string
  props: T
}

export type PageDocument = {
  gameId: string
  route: { d1?: string; d2?: string }
  meta?: { title?: string; desc?: string; ogImage?: string }
  sections: SectionBlock[]
}
