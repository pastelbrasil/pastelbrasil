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

/** Imagens reais dos pratos (Wikimedia Commons). Substitua por fotos próprias do restaurante quando quiser. */
export const DISH_IMAGES = {
  feijoada:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Feijoada%20%C3%A0%20brasileira%20-02.jpg?width=1920",
  acai: "https://commons.wikimedia.org/wiki/Special:FilePath/A%C3%A7a%C3%AD%20na%20tigela.jpg?width=1920",
  churrascoNoPrato:
    "https://commons.wikimedia.org/wiki/Special:FilePath/Churrasco%20no%20prato.jpg?width=1920",
} as const;

export const DISH_FALLBACKS = {
  acai: acaiNaTigela,
  churrascoNoPrato: picanhaBrasileira,
} as const;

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
    alt: "Feijoada brasileira com feijão preto e carnes, servida com arroz, couve e laranja",
  },
];
