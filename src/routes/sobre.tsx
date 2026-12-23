import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/library";
import { SectionLabel } from "@/components/editorial";
import portrait from "@/assets/portrait.jpeg.asset.json";
export const Route = createFileRoute("/sobre")({
  head: () =>
    pageHead(
      "Por trás das palavras",
      "Conheça o espaço literário de Alice Petrecca, entre sentimentos, memórias e mundos imaginários.",
    ),
  component: About,
});
function About() {
  return (
    <main className="about-page section-wrap">
      <SectionLabel number="A AUTORA">ALICE PETRECCA</SectionLabel>
      <div className="about-home">
        <div className="about-photo">
          <img src={portrait.url} alt="Retrato artístico de Alice Petrecca diante do mar" />
        </div>
        <div className="about-copy">
          <h1>
            Por trás
            <br />
            das <em>palavras.</em>
          </h1>
          <p>
            Escrever é encontrar beleza naquilo que muitas vezes não sabemos explicar. Entre
            sentimentos, memórias e mundos imaginários, cada palavra se transforma em uma pequena
            parte de quem escreve.
          </p>
          <div className="signature">Alice Petrecca</div>
          <Link to="/arquivo" className="text-link">
            Entre no meu universo ↗
          </Link>
        </div>
      </div>
    </main>
  );
}
