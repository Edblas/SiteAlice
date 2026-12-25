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
    const { queryPublications } = await import("./publications.server");
    return queryPublications(data.category, data.q, data.page);
  });
export const getPublication = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1).max(180) }))
  .handler(async ({ data }) => {
    const { findPublication } = await import("./publications.server");
    return findPublication(data.slug);
  });
