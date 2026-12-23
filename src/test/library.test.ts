import { describe, it, expect } from "vitest";
import { visiblePublication, normalizeSearch } from "@/lib/library";
import { publicationSchema, slugFor } from "@/lib/publication-schema";
describe("Regras do acervo", () => {
  it("rascunhos não são públicos", () =>
    expect(visiblePublication("draft", "2026-01-01", Date.parse("2026-12-23"))).toBe(false));
  it("publicação futura não é pública antes da data", () =>
    expect(visiblePublication("published", "2027-01-01", Date.parse("2026-12-23"))).toBe(false));
  it("texto publicado fica público na data escolhida", () =>
    expect(visiblePublication("published", "2026-12-23", Date.parse("2026-12-23"))).toBe(true));
  it("preserva quebras de linha de poemas", () => {
    const content = "Primeiro verso\n\nSegundo verso";
    expect(
      publicationSchema.parse({
        title: "Poema",
        category: "poemas",
        content,
        excerpt: "",
        published_at: "2026-12-23T00:00:00.000Z",
        status: "draft",
        cover_path: null,
      }).content,
    ).toBe(content);
  });
  it("não aceita texto vazio", () =>
    expect(
      publicationSchema.safeParse({
        title: "Texto",
        category: "poemas",
        content: "  ",
        excerpt: "",
        published_at: "2026-12-23T00:00:00.000Z",
        status: "draft",
        cover_path: null,
      }).success,
    ).toBe(false));
  it("cria endereço estável sem acentos", () =>
    expect(slugFor("Memórias de nós", "12345678-abcd")).toBe("memorias-de-nos-12345678"));
  it("remove operadores da busca", () =>
    expect(normalizeSearch("rosa%,(silêncio)")).toBe("rosa   silêncio"));
});
