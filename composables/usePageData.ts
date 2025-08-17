import type { PageDocument } from "~/types/page";

export const usePageData = async ({
  gameId,
  d1,
  d2,
}: {
  gameId: string;
  d1?: string;
  d2?: string;
}) => {
  const path = [gameId, d1, d2].filter(Boolean).join("/");
  const { data, error } = await useFetch<PageDocument>(`/api/pages/${path}`, {
    key: `page:${path}`,
    dedupe: "defer",
  });
  if (error.value) throw createError(error.value);
  const page = data.value!;

  return { page, sections: page.sections ?? [] };
};
