import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQueries, useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { categories, pageHead, publicationsOptions } from "@/lib/library";
import {
  LibraryError,
  MissingText,
  PublicationCarousel,
  PublicationList,
  SectionLabel,
} from "@/components/editorial";
const searchSchema = z.object({
  q: z.string().optional(),
  page: z.number().optional(),
});
export const Route = createFileRoute("/arquivo")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({
    q: search.q ?? "",
    page: Math.max(1, Math.floor(search.page ?? 1)),
  }),
  loader: ({ context, deps }) =>
    deps.q
      ? context.queryClient.ensureQueryData(publicationsOptions("", deps.q, deps.page))
      : Promise.all(
          categories.map((c) => context.queryClient.ensureQueryData(publicationsOptions(c.id))),
        ),
  head: () =>
    pageHead(
      "Arquivo literário",
      "Explore os poemas, cartas, contos e fragmentos do acervo de Alice Petrecca.",
    ),
  component: Archive,
  errorComponent: LibraryError,
  notFoundComponent: MissingText,
});
function Archive() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const q = (search.q ?? "").trim();
  const page = Math.max(1, Math.floor(search.page ?? 1));
  return (
    <main className="archive-page section-wrap">
      <SectionLabel number="ÍNDICE">O ACERVO PARTICULAR</SectionLabel>
      <h1>
        Arquivo <em>literário.</em>
      </h1>
      <p className="page-intro">Todas as palavras que encontraram um lugar para ficar.</p>
      <div className="archive-controls">
        <label className="search-box">
          <span className="sr-only">Buscar no acervo</span>
          <input
            aria-label="Buscar no acervo"
            placeholder="Buscar entre as palavras…"
            value={search.q ?? ""}
            maxLength={100}
            onChange={(e) =>
              navigate({
                to: ".",
                search: { q: e.target.value || undefined, page: 1 },
                replace: true,
              })
            }
          />
          <span aria-hidden="true">⌕</span>
        </label>
      </div>
      {q ? <ArchiveSearch q={q} page={page} /> : <ArchiveRows />}
    </main>
  );
}
function ArchiveRows() {
  const results = useSuspenseQueries({
    queries: categories.map((c) => publicationsOptions(c.id)),
  });
  return (
    <div className="archive-rows">
      {categories.map((c, i) => (
        <PublicationCarousel key={c.id} category={c} items={results[i].data.items} />
      ))}
    </div>
  );
}
function ArchiveSearch({ q, page }: { q: string; page: number }) {
  const search = Route.useSearch();
  const { data } = useSuspenseQuery(publicationsOptions("", q, page));
  return (
    <>
      <div className="archive-count">
        {data.count} {data.count === 1 ? "TEXTO" : "TEXTOS"} · DO MAIS RECENTE AO MAIS ANTIGO
      </div>
      {data.items.length ? (
        <PublicationList items={data.items} />
      ) : (
        <div className="empty-state">
          <h2>Nenhuma palavra por aqui.</h2>
          <p>Tente outra busca ou explore todas as categorias.</p>
          <Link to="/arquivo" className="text-link">
            Limpar busca ↗
          </Link>
        </div>
      )}
      <div className="pagination">
        {page > 1 && (
          <Link to="/arquivo" search={{ q: search.q, page: page - 1 }}>
            ← Página anterior
          </Link>
        )}
        {data.count > page * 12 && (
          <Link to="/arquivo" search={{ q: search.q, page: page + 1 }}>
            Próxima página →
          </Link>
        )}
      </div>
    </>
  );
}
