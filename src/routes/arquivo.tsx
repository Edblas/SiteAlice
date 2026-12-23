import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { categories, pageHead, publicationsOptions } from "@/lib/library";
import { LibraryError, MissingText, PublicationList, SectionLabel } from "@/components/editorial";
const searchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  page: z.number().optional(),
});
export const Route = createFileRoute("/arquivo")({
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({
    q: search.q ?? "",
    category: search.category ?? "",
    page: Math.max(1, Math.floor(search.page ?? 1)),
  }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(publicationsOptions(deps.category, deps.q, deps.page)),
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
  const page = Math.max(1, Math.floor(search.page ?? 1));
  const { data } = useSuspenseQuery(
    publicationsOptions(search.category ?? "", search.q ?? "", page),
  );
  return (
    <main className="archive-page section-wrap">
      <SectionLabel number="ÍNDICE">O ACERVO PARTICULAR</SectionLabel>
      <h1>
        Arquivo <em>literário.</em>
      </h1>
      <p className="page-intro">Todas as palavras que encontraram um lugar para ficar.</p>
      <div className="archive-controls">
        <nav aria-label="Filtrar por categoria">
          <Link
            to="/arquivo"
            search={{ q: search.q }}
            className={!search.category ? "selected" : ""}
          >
            Todos
          </Link>
          {categories.map((c) => (
            <Link
              to="/arquivo"
              key={c.id}
              search={{ category: c.id, q: search.q }}
              className={search.category === c.id ? "selected" : ""}
            >
              {c.name}
            </Link>
          ))}
        </nav>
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
                search: { ...search, q: e.target.value || undefined, page: 1 },
                replace: true,
              })
            }
          />
          <span aria-hidden="true">⌕</span>
        </label>
      </div>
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
            Limpar filtros ↗
          </Link>
        </div>
      )}
      <div className="pagination">
        {page > 1 && (
          <Link to="/arquivo" search={{ ...search, page: page - 1 }}>
            ← Página anterior
          </Link>
        )}
        {data.count > page * 12 && (
          <Link to="/arquivo" search={{ ...search, page: page + 1 }}>
            Próxima página →
          </Link>
        )}
      </div>
    </main>
  );
}
