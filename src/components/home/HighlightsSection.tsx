import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { JSX } from "react";

import pastelCarneQueijo from "@/assets/pastel-carne-queijo.jpg";
import { Button } from "@/components/ui/button";
import { DISH_FALLBACKS, DISH_IMAGES } from "@/data/heroSlides";

interface Highlight {
  image: string;
  fallback?: string;
  alt: string;
  tag: string;
  title: string;
  text: string;
}

const HIGHLIGHTS: Highlight[] = [
  {
    image: pastelCarneQueijo,
    alt: "Pastel de carne com queijo aberto ao meio, com o queijo a derreter",
    tag: "Pastel de Feira",
    title: "Pastel de Carne com Queijo",
    text: "Massa estaladiça, carne bem temperada e queijo a derreter.",
  },
  {
    image: DISH_IMAGES.churrascoNoPrato,
    fallback: DISH_FALLBACKS.churrascoNoPrato,
    alt: "Churrasco no prato com arroz, feijão tropeiro, vinagrete, linguiça calabresa cortada e carne assada cortada",
    tag: "Prato Principal",
    title: "Churrasco no Prato",
    text: "Um prato com porção de arroz, feijão tropeiro, vinagrete, linguiça calabresa cortada e uma porção de carne assada cortada.",
  },
  {
    image: DISH_IMAGES.feijoada,
    alt: "Feijoada brasileira com feijão preto e carnes, servida com arroz, couve e laranja",
    tag: "Prato Tradicional",
    title: "Feijoada Tradicional",
    text: "Feijão preto com carnes, acompanhado de arroz, couve e laranja.",
  },
  {
    image: DISH_IMAGES.acai,
    fallback: DISH_FALLBACKS.acai,
    alt: "Açaí na tigela, cremoso e roxo, com granola e fruta por cima",
    tag: "Sobremesa",
    title: "Açaí na Tigela",
    text: "Cremoso e bem fresco, com fruta e granola por cima.",
  },
];

export function HighlightsSection(): JSX.Element {
  return (
    <section
      aria-labelledby="destaques-titulo"
      className="bg-navy py-16 text-navy-foreground sm:py-24"
    >
      <div className="container-site">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-script text-xl text-gold">Para abrir o apetite</p>
            <h2 id="destaques-titulo" className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Prato do Dia & Destaques
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-foreground/75">
              Alguns dos favoritos de quem nos visita. Há sempre um prato do dia diferente à sua
              espera.
            </p>
          </div>
          <Button asChild variant="gold" size="xl" className="shrink-0">
            <Link to="/ementa">
              Ver a Ementa Completa
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <li
              key={item.title}
              className="group overflow-hidden rounded-2xl bg-card text-card-foreground shadow-lift transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={1024}
                  height={768}
                  loading="lazy"
                  onError={(event) => {
                    const img = event.currentTarget;
                    if (item.fallback && img.dataset.fallback !== "1") {
                      img.dataset.fallback = "1";
                      img.src = item.fallback;
                    }
                  }}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
