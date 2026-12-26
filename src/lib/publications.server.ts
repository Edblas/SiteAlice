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
    id: "00000000-0000-4000-8000-000000000009",
    slug: "o-que-restou-do-teu-para-sempre",
    title: "O que restou do teu para sempre",
    category: "poemas",
    content:
      "Eu não sei partir de você.\n\n" +
      "Talvez esse tenha sido o meu maior erro: acreditar que algumas promessas eram fortes o suficiente para sobreviver ao tempo, que certas palavras, quando pronunciadas com ternura, carregavam consigo alguma espécie de eternidade.\n\n" +
      "Mas o tempo passou. E você também.\n\n" +
      "Agora, resta-me aprender a habitar os lugares onde sua presença costumava existir. Há noites em que a ausência parece ocupar mais espaço do que o próprio quarto, e a saudade, que antes me aquecia, tornou-se um peso que já não sei onde depositar.\n\n" +
      "Perdoe-me por não saber me despedir. Nunca ensaiei essa possibilidade. Em minha ingenuidade, pensei que o seu para sempre não tivesse prazo de validade.\n\n" +
      "Demorei a compreender que nem toda intensidade é amor. Às vezes, somos apenas o entusiasmo passageiro de alguém que ainda não aprendeu a permanecer.\n\n" +
      "E você foi assim: como um fogo de artifício. Tão bonito enquanto acontecia, tão breve depois de iluminar o céu.\n\n" +
      "Tenho tentado seguir em frente. Digo a mim mesma que passou, que algumas histórias não precisam de um desfecho para terminar. Mas as lembranças possuem uma crueldade particular: sempre encontram um caminho de volta, mesmo quando todas as portas parecem fechadas.\n\n" +
      "Não espero mais respostas. Talvez porque tenha chorado o suficiente para compreender que existem silêncios que já são uma resposta.\n\n" +
      "Ainda assim, há algo que me inquieta: depois de tanto tempo, por que você continua sendo a parte de mim que não consigo alcançar?\n\n" +
      "Quis acreditar que não havia arrependimentos, que tudo poderia simplesmente se dissolver com o vento frio, sem deixar vestígios. Mas deixei uma pequena fresta aberta, e por ela ainda entram todas as coisas que tentei esquecer.\n\n" +
      "Hoje compreendo que, quando finalmente aprendi a enxergar quem você era, já era tarde demais.\n\n" +
      "E talvez seja essa a parte mais triste: não ter perdido apenas alguém que amei, mas também a pessoa que fui enquanto acreditava que você ficaria.\n\n" +
      "Estou aprendendo a me despedir, embora uma parte de mim ainda espere que você se lembre do caminho de volta.",
    excerpt:
      "Não espero mais respostas. Talvez porque tenha chorado o suficiente para compreender que existem silêncios que já são uma resposta.",
    cover_url: null,
    published_at: "2026-12-25T00:00:00.000Z",
    is_demo: false,
  },
  {
    id: "00000000-0000-4000-8000-000000000008",
    slug: "o-futuro-que-nao-chegou-a-ser-nosso",
    title: "O futuro que não chegou a ser nosso",
    category: "poemas",
    content:
      "Você ainda se lembra da nossa história?\n\n" +
      "Daquelas promessas que fazíamos sem imaginar que um dia precisaríamos aprender a viver sem elas?\n\n" +
      "Houve um tempo em que eu acreditava que o mundo terminava onde começava você. Que não existiria distância capaz de nos separar, nem tempo suficiente para apagar o que jurávamos ser eterno.\n\n" +
      "É estranho pensar que um dia fomos o futuro um do outro e hoje somos apenas duas pessoas tentando não se lembrar demais.\n\n" +
      "Depois que parti, não olhei para trás. Não porque tivesse deixado de sentir, mas porque sabia que, se olhasse, talvez encontrasse motivos para ficar.\n\n" +
      "E eu já não podia mais ficar.\n\n" +
      "Espero que quem vier depois de mim saiba amar as partes de você que eu não soube compreender. Que tenha mais delicadeza onde me faltou maturidade, mais paciência onde deixei feridas, e que nunca precise aprender a perder você.\n\n" +
      "Não desejo que me substitua. Desejo apenas que não precise sentir o que um dia fiz você sentir.\n\n" +
      "Quanto a mim, confesso que a ausência foi menos gentil do que eu havia imaginado. Há dias em que ainda me surpreendo procurando você em lugares onde já não existe razão para procurar.\n\n" +
      "Eu também acreditei que seria para sempre. Também imaginei uma vida inteira, uma casa, os mesmos domingos, o envelhecimento compartilhado e um mundo inteiro que não precisasse de mais ninguém além de nós.\n\n" +
      "Mas crescer talvez seja descobrir que nem toda promessa sobrevive ao tempo. E que algumas histórias não terminam por falta de amor, mas porque o amor, sozinho, não conseguiu mantê-las vivas.\n\n" +
      "Sei que um dia você será feliz novamente. Talvez mais feliz do que foi comigo. Talvez encontre alguém que consiga oferecer tudo aquilo que minhas mãos não souberam guardar.\n\n" +
      "E eu espero, sinceramente, que essa pessoa permaneça.\n\n" +
      "Porque, apesar de tudo, não me arrependo de ter conhecido você. Só lamento que a nossa eternidade tenha durado tão pouco.\n\n" +
      "Ainda penso naquele futuro. Naquele nós que parecia tão inevitável. Na vida que, por algum tempo, tive a ousadia de chamar de nossa.\n\n" +
      "E, se pudesse escolher novamente, talvez ainda desejasse o mesmo:\n\n" +
      "Não uma vida em que eu precisasse aprender a viver sem você, mas uma em que, até o último dos nossos dias, ainda fôssemos nós dois.",
    excerpt:
      "Ainda penso naquele futuro. Naquele nós que parecia tão inevitável. Na vida que, por algum tempo, tive a ousadia de chamar de nossa.",
    cover_url: null,
    published_at: "2026-12-25T00:00:00.000Z",
    is_demo: false,
  },
  {
    id: "00000000-0000-4000-8000-000000000007",
    slug: "se-voce-ainda-me-ouve",
    title: "Se Você Ainda Me Ouve",
    category: "poemas",
    content:
      "No silêncio, ninguém responde,\n" +
      "mas, ainda assim, eu ouço a sua voz.\n" +
      "E se você simplesmente viesse,\n" +
      "se me envolvesse nos braços\n" +
      "e me permitisse descansar de mim?\n\n" +
      "As lágrimas caem…\n" +
      "e eu já não tento impedi-las.\n" +
      "Deixo que escorram,\n" +
      "como se pudessem levar consigo\n" +
      "tudo aquilo que não consigo dizer.\n\n" +
      "A escuridão se aproxima,\n" +
      "e está cada vez mais difícil permanecer de pé.\n" +
      "Há dias em que até respirar parece exigir coragem,\n" +
      "e eu só queria, por um instante,\n" +
      "não precisar ser forte.\n\n" +
      "Se você me ouvir chamar,\n" +
      "mesmo que minha voz mal atravesse o silêncio,\n" +
      "você virá para mais perto?\n\n" +
      "Pode me prometer, ao menos uma vez,\n" +
      "que não vai embora?\n" +
      "Que, quando o mundo se tornar insuportável,\n" +
      "ainda haverá um lugar nos seus braços\n" +
      "onde eu possa esquecer o medo de perder você?\n\n" +
      "Deite-se comigo.\n" +
      "Não precisa dizer nada.\n" +
      "Apenas fique.\n" +
      "Talvez, se eu puder sentir sua presença,\n" +
      "meus fantasmas finalmente adormeçam.\n\n" +
      "Porque, quando você está aqui,\n" +
      "o medo já não parece tão grande,\n" +
      "e até a escuridão aprende\n" +
      "a não me assustar tanto.\n\n" +
      "Agora, por favor,\n" +
      "não esconda sua alma de mim.\n" +
      "Deixe-me conhecer até aquilo que você teme revelar.\n" +
      "Não precisa fingir que está tudo bem.\n" +
      "Eu também tenho minhas ruínas,\n" +
      "e, ainda assim,\n" +
      "há espaço em mim para acolher as suas.\n\n" +
      "Olhe para mim.\n" +
      "Aqui estou.\n" +
      "Mesmo em meus dias mais sombrios,\n" +
      "ainda há uma parte de mim\n" +
      "que deseja ser abrigo para você.\n\n" +
      "Então, se ainda puder me ouvir,\n" +
      "venha…\n" +
      "e faça meu coração descansar desse choro.\n\n" +
      "Haverá outros dias.\n" +
      "Dias mais gentis,\n" +
      "manhãs que não doerão tanto,\n" +
      "um futuro que ainda não sabemos nomear.\n\n" +
      "Dias para você.\n" +
      "Dias para mim.\n" +
      "Dias que, quem sabe,\n" +
      "a vida ainda nos permitirá chamar de nossos.",
    excerpt:
      "Deite-se comigo. Não precisa dizer nada. Apenas fique. Talvez, se eu puder sentir sua presença, meus fantasmas finalmente adormeçam.",
    cover_url: null,
    published_at: "2026-12-25T00:00:00.000Z",
    is_demo: false,
  },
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
