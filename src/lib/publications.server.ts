// Acervo local da biblioteca — a fonte única das publicações do site.
// Fica no servidor (.server.ts) para que o texto completo não seja enviado
// ao bundle do cliente.
export type LocalPublication = {
  id: string;
  slug: string;
  title: string;
  category: "poemas" | "cartas" | "contos" | "fragmentos";
  content: string;
  excerpt: string;
  cover_url: string | null;
  published_at: string;
  is_demo: boolean;
};

export const publications: LocalPublication[] = [
  {
    id: "00000000-0000-4000-8000-000000000006",
    slug: "nem-todo-abismo-esta-sob-a-agua",
    title: "Nem Todo Abismo Está Sob a Água.",
    category: "poemas",
    content:
      "Há abismos que nem o oceano seria capaz de esconder.\n\n" +
      "Podemos descer milhares de metros, atravessar águas onde a luz jamais existiu, descobrir criaturas que parecem ter sido concebidas por um pesadelo. Podemos mapear o desconhecido, dar nomes ao que nos assusta e fingir que, uma vez descoberto, nada mais nos surpreende.\n\n" +
      "Mas a mente humana não se deixa cartografar.\n\n" +
      "Há pensamentos que nem mesmo aquele que os carrega consegue compreender. Memórias enterradas que continuam respirando sob a superfície, desejos que jamais ousariam confessar, e partes de si que permanecem desconhecidas até que alguma circunstância cruel as desperte.\n\n" +
      "O oceano tem profundidade, mas não intenção.\n" +
      "A mente, por outro lado, pode esconder verdades, fabricar ilusões e destruir silenciosamente aquele que acredita conhecê-la.\n\n" +
      "Talvez seja por isso que nunca devemos confiar inteiramente naquilo que vemos. Nem nos outros. Nem em nós mesmos.\n\n" +
      "Porque existem lugares onde a luz não alcança.\n\n" +
      "E o mais assustador é que alguns deles não estão sob o mar.\n\n" +
      "Estão dentro de nós.",
    excerpt:
      "Há abismos que nem o oceano seria capaz de esconder. E o mais assustador é que alguns deles não estão sob o mar — estão dentro de nós.",
    cover_url: null,
    published_at: "2026-12-25T00:00:00.000Z",
    is_demo: false,
  },
  {
    id: "00000000-0000-4000-8000-000000000005",
    slug: "a-calmaria-que-me-afogou",
    title: "A Calmaria Que Me Afogou",
    category: "poemas",
    content:
      "Eu ainda não te esqueci,\n" +
      "e temo que nem o tempo ouse tocar teu nome dentro de mim.\n" +
      "Você ficou como cicatriz malfeita,\n" +
      "aquela que o corpo tenta curar, mas o coração insiste em abrir.\n" +
      "Talvez nunca te esqueça,\n" +
      "e isso não me assusta,\n" +
      "porque entendi que há dores que não passam,\n" +
      "apenas aprendem a respirar dentro da gente.\n" +
      "Você foi minha calmaria em meio à tempestade,\n" +
      "mas o que ninguém me disse\n" +
      "é que até o mar sereno pode afogar.\n" +
      "E eu, tola, mergulhei em você\n" +
      "como quem confunde abrigo com destino.\n" +
      "Hoje, o vento ainda traz teu nome,\n" +
      "e eu o deixo soprar,\n" +
      "não por esperança,\n" +
      "mas por resignação.\n" +
      "Eu te amei como quem sangra bonito,\n" +
      "como quem se destrói sorrindo.\n" +
      "E agora sei:\n" +
      "não era o amor que me faltava,\n" +
      "era o amor que me sobrava,\n" +
      "pra alguém que nunca quis ficar.\n" +
      "Você foi o descanso que me cansou,\n" +
      "o silêncio que me gritou.\n" +
      "E eu sigo…\n" +
      "com a alma exausta,\n" +
      "mas grata,\n" +
      "por ter provado o que é\n" +
      "amar até perder o ar.",
    excerpt:
      "Você foi minha calmaria em meio à tempestade, mas o que ninguém me disse é que até o mar sereno pode afogar.",
    cover_url: null,
    published_at: "2026-12-25T00:00:00.000Z",
    is_demo: false,
  },
  {
    id: "00000000-0000-4000-8000-000000000001",
    slug: "o-que-floresce-no-silencio",
    title: "O que floresce no silêncio",
    category: "poemas",
    content:
      "Há um jardim\nque ninguém vê.\n\nCresce entre as palavras\nque eu não disse\ne as noites\nque aprendi a atravessar.\n\nNem toda flor\nprecisa da luz\npara lembrar\ncomo se abre.",
    excerpt:
      "Há um jardim que ninguém vê. Cresce entre as palavras que eu não disse e as noites que aprendi a atravessar.",
    cover_url: null,
    published_at: "2026-12-20T00:00:00.000Z",
    is_demo: true,
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    slug: "para-quem-ainda-habita-em-mim",
    title: "Para quem ainda habita em mim",
    category: "cartas",
    content:
      "Não sei se esta carta encontrará você. Talvez encontre apenas o lugar que deixou.\n\nHá ausências que não fazem barulho. Sentam-se à mesa, abrem as janelas e permanecem, mesmo quando a casa parece vazia.\n\nHoje não escrevo para pedir que volte. Escrevo para deixar a porta aberta para aquilo que fui — e aprender, devagar, a fechá-la.",
    excerpt:
      "Há ausências que não fazem barulho. Sentam-se à mesa e permanecem, mesmo quando a casa parece vazia.",
    cover_url: null,
    published_at: "2026-12-18T00:00:00.000Z",
    is_demo: true,
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    slug: "a-casa-das-janelas-fechadas",
    title: "A casa das janelas fechadas",
    category: "contos",
    content:
      "A casa no fim da rua nunca acendia as luzes. Ainda assim, toda noite, alguém deixava uma rosa no parapeito.\n\nClara percebeu o detalhe no inverno em que voltou à cidade. Não lembrava de quem morava ali; lembrava apenas do piano, ouvido de longe, quando era criança.\n\nNaquela noite, a janela se abriu. Não havia ninguém do outro lado. Sobre a madeira, uma carta levava seu nome.\n\nEla não a abriu. Pela primeira vez, preferiu que uma história permanecesse inteira dentro do silêncio.",
    excerpt:
      "A casa no fim da rua nunca acendia as luzes. Ainda assim, toda noite, alguém deixava uma rosa no parapeito.",
    cover_url: null,
    published_at: "2026-12-15T00:00:00.000Z",
    is_demo: true,
  },
  {
    id: "00000000-0000-4000-8000-000000000004",
    slug: "sobre-permanecer",
    title: "Sobre permanecer",
    category: "fragmentos",
    content:
      "Às vezes, permanecer não é ficar no mesmo lugar. É levar consigo aquilo que ainda merece existir.\n\nUma lembrança. Uma palavra. A delicadeza de continuar.",
    excerpt:
      "Às vezes, permanecer não é ficar no mesmo lugar. É levar consigo aquilo que ainda merece existir.",
    cover_url: null,
    published_at: "2026-12-12T00:00:00.000Z",
    is_demo: true,
  },
];

const PAGE_SIZE = 12;

export function queryPublications(category: string, q: string, page: number) {
  const term = q.replace(/[%_,().\\]/g, " ").trim().toLowerCase();
  const now = Date.now();
  const filtered = publications.filter((p) => {
    if (new Date(p.published_at).getTime() > now) return false;
    if (category && p.category !== category) return false;
    if (
      term &&
      !p.title.toLowerCase().includes(term) &&
      !p.content.toLowerCase().includes(term)
    )
      return false;
    return true;
  });
  const sorted = [...filtered].sort((a, b) => {
    const diff = new Date(b.published_at).getTime() - new Date(a.published_at).getTime();
    if (diff !== 0) return diff;
    return a.id < b.id ? 1 : a.id > b.id ? -1 : 0;
  });
  const start = (page - 1) * PAGE_SIZE;
  const items = sorted.slice(start, start + PAGE_SIZE).map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    category: p.category,
    excerpt: p.excerpt,
    published_at: p.published_at,
    is_demo: p.is_demo,
  }));
  return { items, count: sorted.length };
}

export function findPublication(slug: string) {
  const now = Date.now();
  const p = publications.find(
    (x) => x.slug === slug && new Date(x.published_at).getTime() <= now,
  );
  return p ? { ...p, coverUrl: p.cover_url } : null;
}
