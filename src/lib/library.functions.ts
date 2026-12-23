import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
const listSchema = z.object({
  category: z.string().max(20),
  q: z.string().max(100),
  page: z.number().int().min(1).max(10000),
});
export const getPublications = createServerFn({ method: "GET" })
  .inputValidator(listSchema)
  .handler(async ({ data }) => {
    const { publicLibraryClient } = await import("./library.server");
    const supabase = publicLibraryClient();
    let query = supabase
      .from("publications")
      .select("id,slug,title,category,excerpt,published_at,is_demo", { count: "exact" })
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .order("id", { ascending: false });
    if (data.category) query = query.eq("category", data.category);
    const term = data.q.replace(/[%_,().\\]/g, " ").trim();
    if (term) query = query.or(`title.ilike.%${term}%,content.ilike.%${term}%`);
    const result = await query.range((data.page - 1) * 12, data.page * 12 - 1);
    if (result.error) throw new Error("Não foi possível abrir o acervo. Tente novamente.");
    return { items: result.data ?? [], count: result.count ?? 0 };
  });
export const getPublication = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1).max(180) }))
  .handler(async ({ data }) => {
    const { publicLibraryClient } = await import("./library.server");
    const supabase = publicLibraryClient();
    const result = await supabase
      .from("publications")
      .select("*")
      .eq("slug", data.slug)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .maybeSingle();
    if (result.error) throw new Error("Não foi possível abrir este texto.");
    let coverUrl: string | null = null;
    if (result.data?.cover_path) {
      const signed = await supabase.storage
        .from("literary-covers")
        .createSignedUrl(result.data.cover_path, 3600);
      coverUrl =
        signed.data?.signedUrl?.replace(
          process.env["SUPABASE_URL"] ?? "",
          import.meta.env["VITE_SUPABASE_URL"] ?? process.env["SUPABASE_URL"] ?? "",
        ) ?? null;
    }
    return result.data ? { ...result.data, coverUrl } : null;
  });
