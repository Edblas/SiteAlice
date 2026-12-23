import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { categories, categoryName, dateLabel } from "@/lib/library";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
export function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <header className="site-header">
      <Link to="/" className="wordmark">
        Alice Petrecca<span>ESCRITA & SENTIMENTO</span>
      </Link>
      <nav className="desktop-nav" aria-label="Navegação principal">
        <Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }}>
          Início
        </Link>
        {categories.map((c) => (
          <Link key={c.id} to="/categoria/$category" params={{ category: c.id }}>
            {c.name}
          </Link>
        ))}
        <Link to="/sobre">Sobre</Link>
        <span className="nav-separator" />
        <Link to="/arquivo" className="archive-nav">
          Arquivo <span>↗</span>
        </Link>
      </nav>
      <Sheet key={pathname}>
        <SheetTrigger className="mobile-menu" aria-label="Abrir menu">
          Menu <span>☰</span>
        </SheetTrigger>
        <SheetContent className="literary-menu">
          <SheetTitle className="menu-title">Índice</SheetTitle>
          <nav aria-label="Navegação móvel">
            {[
              { to: "/", name: "Início" },
              { to: "/arquivo", name: "Arquivo" },
              { to: "/sobre", name: "Sobre" },
            ].map((n) => (
              <SheetClose asChild key={n.to}>
                <Link to={n.to}>{n.name}</Link>
              </SheetClose>
            ))}
            {categories.map((c) => (
              <SheetClose asChild key={c.id}>
                <Link to="/categoria/$category" params={{ category: c.id }}>
                  {c.name}
                </Link>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="footer-name">
          Alice Petrecca
        </Link>
        <p>Palavras para os que sentem demais.</p>
      </div>
      <span className="ornament">✦</span>
      <div className="footer-right">
        <Link to="/arquivo">Explorar o acervo ↗</Link>
        <Link to="/admin">Área da autora</Link>
        <small>© {new Date().getFullYear()} Alice Petrecca</small>
      </div>
    </footer>
  );
}
export function ClientReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? (
    <span data-testid="client-ready" className="sr-only">
      Biblioteca pronta
    </span>
  ) : null;
}
export function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="label-line" />
      {children}
    </div>
  );
}
export function TextLink({
  slug,
  children = "Ler o texto",
}: {
  slug: string;
  children?: React.ReactNode;
}) {
  return (
    <Link className="text-link" to="/texto/$slug" params={{ slug }}>
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function PublicationList({
  items,
}: {
  items: {
    id: string;
    slug: string;
    title: string;
    category: string;
    excerpt: string;
    published_at: string;
    is_demo: boolean;
  }[];
}) {
  return (
    <div className="publication-list">
      {items.map((p, i) => (
        <article key={p.id} className="archive-entry">
          <span className="entry-number">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className="eyebrow">
              {categoryName(p.category)}{" "}
              {p.is_demo && <span className="demo-tag">· demonstração</span>}
            </div>
            <h2>
              <Link to="/texto/$slug" params={{ slug: p.slug }}>
                {p.title}
              </Link>
            </h2>
            <p>{p.excerpt}</p>
            <small>{dateLabel(p.published_at)}</small>
          </div>
          <TextLink slug={p.slug}>Ler</TextLink>
        </article>
      ))}
    </div>
  );
}
export function LibraryError() {
  return (
    <div className="empty-state">
      <h1>Uma pausa entre as páginas.</h1>
      <p>Não foi possível abrir o acervo. Por favor, tente novamente.</p>
      <button onClick={() => window.location.reload()} className="outline-button">
        Tentar novamente
      </button>
    </div>
  );
}
export function MissingText() {
  return (
    <div className="empty-state">
      <h1>Esta página ainda não foi escrita.</h1>
      <p>O texto não está disponível para leitura.</p>
      <Link to="/arquivo" className="outline-button">
        Voltar ao arquivo
      </Link>
    </div>
  );
}
