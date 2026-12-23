import { queryOptions } from "@tanstack/react-query";
import { getPublications } from "./library.functions";
export const author = "Alice Petrecca";
export const categories = [
  {
    id: "poemas",
    name: "Poemas",
    description: "Versos que nasceram de sentimentos que não encontraram outro lugar.",
  },
  {
    id: "cartas",
    name: "Cartas",
    description: "Palavras destinadas a alguém, a algum lugar ou talvez a ninguém.",
  },
  {
    id: "contos",
    name: "Contos",
    description: "Histórias onde a beleza e a escuridão caminham juntas.",
  },
  {
    id: "fragmentos",
    name: "Fragmentos",
    description: "Pequenos pedaços de pensamentos, memórias e sentimentos.",
  },
] as const;
export const categoryName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;
export const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
export function normalizeSearch(value: string) {
  return value
    .replace(/[%_,().\\]/g, " ")
    .trim()
    .slice(0, 100);
}
export function visiblePublication(status: string, date: string, now = Date.now()) {
  return status === "published" && new Date(date).getTime() <= now;
}
export const publicationsOptions = (category = "", q = "", page = 1) =>
  queryOptions({
    queryKey: ["publications", category, q, page],
    queryFn: () => getPublications({ data: { category, q, page } }),
    staleTime: 30_000,
  });
export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Alice Petrecca` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Alice Petrecca` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
