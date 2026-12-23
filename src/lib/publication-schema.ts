import { z } from "zod";
export const publicationSchema = z.object({
  title: z.string().trim().min(1, "Dê um título ao texto.").max(200),
  category: z.enum(["poemas", "cartas", "contos", "fragmentos"]),
  content: z
    .string()
    .min(1, "Escreva seu texto.")
    .max(100000)
    .refine((s) => s.trim().length > 0, "Escreva seu texto."),
  excerpt: z.string().max(600),
  published_at: z.string().datetime(),
  status: z.enum(["draft", "published"]),
  cover_path: z.string().nullable(),
});
export function slugFor(title: string, id: string) {
  return `${
    title
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 130) || "texto"
  }-${id.slice(0, 8)}`;
}
