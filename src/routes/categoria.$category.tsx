import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categories, pageHead, publicationsOptions } from "@/lib/library";
import { LibraryError, MissingText, PublicationList, SectionLabel } from "@/components/editorial";
export const Route = createFileRoute("/categoria/$category")({
  loader: ({ context, params }) => {
    if (!categories.some((c) => c.id === params.category)) throw notFound();
    return context.queryClient.ensureQueryData(publicationsOptions(params.category));
  },
  head: ({ params }) =>
    pageHead(
      categories.find((c) => c.id === params.category)?.name ?? "Estante literária",
      categories.find((c) => c.id === params.category)?.description ?? "Acervo de Alice Petrecca.",
    ),
  component: Category,
  errorComponent: LibraryError,
  notFoundComponent: MissingText,
});
function Category() {
  const { category } = Route.useParams();
  const item = categories.find((c) => c.id === category);
  const { data } = useSuspenseQuery(publicationsOptions(category));
  return (
    <main className="archive-page section-wrap">
      <SectionLabel number="ESTANTE">O UNIVERSO LITERÁRIO</SectionLabel>
      <h1>
        {item?.name}
        <em>.</em>
      </h1>
      <p className="page-intro">{item?.description}</p>
      <PublicationList items={data.items} />
      {!data.items.length && (
        <div className="empty-state">Esta estante aguarda suas primeiras palavras.</div>
      )}
      <Link to="/arquivo" search={{ category }} className="text-link">
        Explorar a estante completa ↗
      </Link>
    </main>
  );
}
