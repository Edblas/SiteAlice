import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { categories, categoryName, dateLabel, pageHead, publicationsOptions } from "@/lib/library";
import { SectionLabel, TextLink, LibraryError, MissingText } from "@/components/editorial";
import still from "@/assets/literary-still.png";
import portrait from "@/assets/portrait.jpeg";
import mountains from "@/assets/mountains.jpeg";
import evening from "@/assets/evening.jpeg";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Onde a escuridão também floresce",
      "O universo literário de Alice Petrecca: poemas, cartas, contos e fragmentos.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(publicationsOptions()),
  component: Home,
  errorComponent: LibraryError,
  notFoundComponent: MissingText,
});
function Home() {
  const { data } = useSuspenseQuery(publicationsOptions());
  const [featured, ...other] = data.items;
  return (
    <main>
      <section className="hero">
        <div className="hero-topline">
          <span>UM ACERVO DE PALAVRAS & SILÊNCIOS</span>
          <span>EST. 2026 · BRASIL</span>
        </div>
        <div className="hero-image">
          <img
            src={still}
            alt="Rosa vinho sobre um livro antigo, iluminada por uma vela"
            fetchPriority="high"
          />
          <span className="image-caption">A beleza também vive nas sombras.</span>
        </div>
        <div className="hero-copy">
          <div className="eyebrow hero-author">O UNIVERSO LITERÁRIO DE ALICE PETRECCA</div>
          <h1>
            Onde a escuridão
            <br />
            também <em>floresce.</em>
          </h1>
          <p>
            Um universo particular entre palavras, silêncios,
            <br className="desktop-break" /> sentimentos e histórias que insistem em existir.
          </p>
          <Link to="/arquivo" className="outline-button">
            ENTRAR NO MEU UNIVERSO <span>↗</span>
          </Link>
        </div>
        <div className="hero-margin">POESIA · MEMÓRIA · IMAGINAÇÃO</div>
        <a href="#publicacoes" className="scroll-note">
          <span>↓</span> HÁ MAIS ENTRE AS PÁGINAS
        </a>
        <div className="hero-bottom-ornament">✦</div>
      </section>
      <section id="publicacoes" className="recent section-wrap">
        <SectionLabel number="01">ÚLTIMAS PUBLICAÇÕES</SectionLabel>
        <div className="section-heading">
          <div>
            <h2>
              Palavras que <em>ficaram.</em>
            </h2>
            <p>Algumas histórias não terminam quando são escritas.</p>
          </div>
          <Link to="/arquivo" className="text-link">
            Todo o acervo <span>↗</span>
          </Link>
        </div>
        {featured ? (
          <div className="recent-grid">
            <article className="featured-publication">
              <Link to="/texto/$slug" params={{ slug: featured.slug }} className="feature-photo">
                <img
                  src={evening}
                  alt="Uma pausa diante da cidade ao anoitecer"
                  loading="lazy"
                />
                <span>01 / ENTRE O SENTIR E O ESCREVER</span>
              </Link>
              <div className="eyebrow">
                {categoryName(featured.category)}
                <span className="demo-tag">{featured.is_demo ? " · demonstração" : ""}</span>
              </div>
              <h3>
                <Link to="/texto/$slug" params={{ slug: featured.slug }}>
                  {featured.title}
                </Link>
              </h3>
              <p>{featured.excerpt}</p>
              <div className="publication-bottom">
                <small>{dateLabel(featured.published_at)}</small>
                <TextLink slug={featured.slug} />
              </div>
            </article>
            <div className="recent-side">
              {other.slice(0, 3).map((p, i) => (
                <article key={p.id}>
                  <div className="eyebrow">
                    {categoryName(p.category)} <span className="article-index">0{i + 2}</span>
                  </div>
                  <h3>
                    <Link to="/texto/$slug" params={{ slug: p.slug }}>
                      {p.title}
                    </Link>
                  </h3>
                  <p>{p.excerpt}</p>
                  <div className="publication-bottom">
                    <small>{dateLabel(p.published_at)}</small>
                    <TextLink slug={p.slug} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <p className="empty-state">O acervo aguarda suas primeiras palavras.</p>
        )}
      </section>
      <section className="categories-section section-wrap">
        <SectionLabel number="02">AS ESTANTES DO MEU UNIVERSO</SectionLabel>
        <div className="section-heading">
          <h2>
            Cada palavra, <em>um lugar.</em>
          </h2>
          <span className="ornament">✦</span>
        </div>
        <div className="category-grid">
          {categories.map((c, i) => (
            <Link
              className={`category-tile tile-${i}`}
              key={c.id}
              to="/categoria/$category"
              params={{ category: c.id }}
            >
              {i === 0 && <img src={still} alt="" loading="lazy" />}
              {i === 2 && <img src={mountains} alt="" loading="lazy" />}
              <div>
                <span className="eyebrow">
                  0{i + 1} / {c.name.toUpperCase()}
                </span>
                <h3>
                  {c.name}
                  <span>↗</span>
                </h3>
                <p>{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="about-home section-wrap">
        <div className="about-photo">
          <img
            src={portrait}
            alt="Retrato artístico de Alice Petrecca diante do mar"
            loading="lazy"
          />
          <span>ALICE PETRECCA / UM RETRATO EM SILÊNCIO</span>
        </div>
        <div className="about-copy">
          <SectionLabel number="03">A AUTORA</SectionLabel>
          <h2>
            Por trás
            <br />
            das <em>palavras.</em>
          </h2>
          <p>
            Escrever é encontrar beleza naquilo que muitas vezes não sabemos explicar. Entre
            sentimentos, memórias e mundos imaginários, cada palavra se transforma em uma pequena
            parte de quem escreve.
          </p>
          <Link to="/sobre" className="text-link">
            Um pouco sobre mim <span>↗</span>
          </Link>
          <a
            href="https://www.instagram.com/alicepetrecca7"
            target="_blank"
            rel="noreferrer"
            className="outline-button about-social"
          >
            SEGUIR NO INSTAGRAM <span>↗</span>
          </a>
          <div className="signature">Alice Petrecca</div>
        </div>
      </section>
      <section className="quote-section">
        <span className="ornament">✦</span>
        <blockquote>
          “Há coisas que florescem justamente
          <br />
          onde ninguém ousa olhar.”
        </blockquote>
        <span className="eyebrow">ENTRE PALAVRAS E SILÊNCIOS</span>
      </section>
    </main>
  );
}
