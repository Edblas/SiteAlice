import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getPublication } from "@/lib/library.functions";
import { author, categoryName, dateLabel, pageHead, publicationsOptions } from "@/lib/library";
import { LibraryError, MissingText, TextLink } from "@/components/editorial";
const options = (slug: string) =>
  queryOptions({
    queryKey: ["publication", slug],
    queryFn: async () => {
      const p = await getPublication({ data: { slug } });
      if (!p) throw notFound();
      return p;
    },
    staleTime: 30_000,
  });
export const Route = createFileRoute("/texto/$slug")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(options(params.slug)),
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title ?? "Leitura",
      loaderData?.excerpt ?? "Uma página do universo literário de Alice Petrecca.",
    ),
  component: Reading,
  errorComponent: LibraryError,
  notFoundComponent: MissingText,
});
function Reading() {
  const { slug } = Route.useParams();
  const { data: p } = useSuspenseQuery(options(slug));
  return (
    <main className="reading-page">
      <Link to="/categoria/$category" params={{ category: p.category }} className="back-link">
        ← Voltar para {categoryName(p.category)}
      </Link>
      <header className="reading-heading">
        <div className="eyebrow">{categoryName(p.category)}</div>
        <h1>{p.title}</h1>
        <div className="reading-meta">
          {dateLabel(p.published_at)}
          <span>·</span>
          {p.is_demo ? "Texto de demonstração" : author}
        </div>
      </header>
      {p.is_demo && (
        <p className="demo-notice">
          Texto de demonstração para apresentar a experiência de leitura. Não é uma obra da autora.
        </p>
      )}
      {p.coverUrl && <img className="reading-cover" src={p.coverUrl} alt={`Capa de ${p.title}`} />}
      <div className={`reading-content ${p.category === "poemas" ? "poem" : ""}`}>{p.content}</div>
      <div className="reading-end">✦</div>
      <Related category={p.category} slug={p.slug} />
    </main>
  );
}
function Related({ category, slug }: { category: string; slug: string }) {
  const { data } = useSuspenseQuery(publicationsOptions(category));
  const other = data.items.filter((p) => p.slug !== slug).slice(0, 2);
  return (
    <aside className="related">
      <div className="eyebrow">CONTINUE ENTRE AS PÁGINAS</div>
      {other.map((p) => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <TextLink slug={p.slug} />
        </div>
      ))}
      <Link to="/arquivo" className="text-link">
        Voltar ao arquivo ↗
      </Link>
    </aside>
  );
}
