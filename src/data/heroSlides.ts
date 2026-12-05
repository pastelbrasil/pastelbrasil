import heroPasteis from "@/assets/hero-pasteis.jpg";

export interface HeroSlide {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly highlight: string;
  readonly phrase: string;
  readonly image: string;
  readonly alt: string;
}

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
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=1920&q=80",
    alt: "Taça de açaí cremoso com granola, banana e frutos vermelhos por cima",
  },
  {
    id: "picanha",
    eyebrow: "Grelhados Brasileiros",
    title: "Picanha Suculenta, Sabor de",
    highlight: "Verdade",
    phrase:
      "Carne no ponto, arroz, feijão e farofa como manda a tradição. Venha matar saudades do churrasco brasileiro.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80",
    alt: "Carne grelhada suculenta servida numa tábua de madeira",
  },
  {
    id: "pratos",
    eyebrow: "Pratos Caseiros",
    title: "Comida de Casa, Feita com",
    highlight: "Carinho",
    phrase:
      "Feijoada, pratos do dia e receitas de família servidos num ambiente acolhedor. Aqui, cada visita sabe a casa.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1920&q=80",
    alt: "Prato caseiro colorido servido na mesa do restaurante",
  },
];
