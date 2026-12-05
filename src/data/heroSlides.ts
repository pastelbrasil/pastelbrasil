import acaiNaTigela from "@/assets/acai-na-tigela.jpg";
import heroPasteis from "@/assets/hero-pasteis.jpg";
import picanhaBrasileira from "@/assets/picanha-brasileira.jpg";

export interface HeroSlide {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly highlight: string;
  readonly phrase: string;
  readonly image: string;
  readonly alt: string;
  /** Imagem usada se a principal não carregar. */
  readonly fallback?: string;
}

const WIKI = "https://commons.wikimedia.org/wiki/Special:FilePath/";

function wiki(ficheiro: string): string {
  return `${WIKI}${encodeURIComponent(ficheiro)}?width=1280`;
}

/** Imagens reais dos pratos (Wikimedia Commons). Substitua por fotos próprias do restaurante quando quiser. */
export const DISH_IMAGES = {
  feijoada: wiki("Feijoada à brasileira -02.jpg"),
  acai: wiki("Açaí na tigela.jpg"),
  churrascoNoPrato: wiki("Churrasco no prato.jpg"),
  strogonoffDeFrango: wiki("Strogonoff de frango.jpg"),
  bifeAcebolado: wiki("Bife acebolado.jpg"),
  escondidinho: wiki("Escondidinho de carne seca.jpg"),
  moqueca: wiki("Moqueca de peixe.jpg"),
} as const;

/** Fotos locais de pratos, usadas se as imagens externas não carregarem. */
export const DISH_FALLBACKS = {
  acai: acaiNaTigela,
  churrascoNoPrato: picanhaBrasileira,
  feijoada: picanhaBrasileira,
  generico: picanhaBrasileira,
} as const;

/**
 * Lista de fotos a tentar por prato (por ordem). Sempre fotos de pratos, nunca o logo.
 */
export const DISH_IMAGE_CANDIDATES: Readonly<Record<string, ReadonlyArray<string>>> = {
  feijoada: [DISH_IMAGES.feijoada, wiki("Feijoada.jpg"), wiki("Feijoada 01.jpg")],
  "strogonoff-de-frango": [
    DISH_IMAGES.strogonoffDeFrango,
    wiki("Estrogonofe de frango.jpg"),
    wiki("Strogonoff.jpg"),
    wiki("Beef Stroganoff.jpg"),
  ],
  "bife-acebolado": [
    DISH_IMAGES.bifeAcebolado,
    wiki("Bife acebolado com arroz e feijão.jpg"),
    wiki("Prato feito.jpg"),
  ],
  "escondidinho-de-carne-seca": [
    DISH_IMAGES.escondidinho,
    wiki("Escondidinho.jpg"),
    wiki("Escondidinho de carne seca com mandioca.jpg"),
  ],
  "moqueca-de-peixe": [
    DISH_IMAGES.moqueca,
    wiki("Moqueca.jpg"),
    wiki("Moqueca capixaba.jpg"),
    wiki("Moqueca baiana.jpg"),
  ],
  "churrasco-no-prato": [DISH_IMAGES.churrascoNoPrato, picanhaBrasileira],
  acai: [DISH_IMAGES.acai, acaiNaTigela],
  pasteis: [heroPasteis],
};

/**
 * Slides do hero da página inicial.
 * Para trocar uma imagem, basta substituir o valor de "image" (URL ou import de src/assets).
 */
export const HERO_SLIDES: ReadonlyArray<HeroSlide> = [
  {
    id: "pasteis",
    eyebrow: "Pastéis de Feira",
    title: "Pastéis Estaladiços, Fritos na",
    highlight: "Hora",
    phrase:
      "Massa caseira, recheio generoso e aquele estalar dourado à primeira dentada. Impossível comer só um!",
    image: heroPasteis,
    alt: "Pastéis de feira dourados e estaladiços, um deles aberto com recheio de carne e queijo",
  },
  {
    id: "acai",
    eyebrow: "Açaí Cremoso",
    title: "A Energia do Brasil numa",
    highlight: "Taça",
    phrase:
      "Açaí bem gelado e cremoso, com granola, fruta fresca e os toppings que quiser. O doce perfeito para qualquer hora.",
    image: DISH_IMAGES.acai,
    fallback: DISH_FALLBACKS.acai,
    alt: "Açaí na tigela, cremoso e roxo, com granola e fruta por cima",
  },
  {
    id: "churrasco-no-prato",
    eyebrow: "Churrasco no Prato",
    title: "Churrasco no Prato, Sabor de",
    highlight: "Verdade",
    phrase:
      "Um prato com porção de arroz, feijão tropeiro, vinagrete, linguiça calabresa cortada e uma porção de carne assada cortada. Venha matar saudades do churrasco brasileiro.",
    image: DISH_IMAGES.churrascoNoPrato,
    fallback: DISH_FALLBACKS.churrascoNoPrato,
    alt: "Churrasco no prato com arroz, feijão tropeiro, vinagrete, linguiça calabresa cortada e carne assada cortada",
  },
  {
    id: "feijoada",
    eyebrow: "Feijoada Tradicional",
    title: "Feijoada de Verdade, Feita com",
    highlight: "Carinho",
    phrase:
      "Feijão preto cozido lentamente com carnes, servido com arroz, couve e laranja. Aqui, cada visita sabe a casa.",
    image: DISH_IMAGES.feijoada,
    fallback: DISH_FALLBACKS.feijoada,
    alt: "Feijoada brasileira com feijão preto e carnes, servida com arroz, couve e laranja",
  },
];
