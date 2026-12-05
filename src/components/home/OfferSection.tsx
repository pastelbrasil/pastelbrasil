import { Beef, IceCreamBowl, PartyPopper, Sandwich } from "lucide-react";
import type { JSX } from "react";

const OFFERS = [
  {
    icon: Sandwich,
    title: "Pastéis Artesanais",
    text: "Massa crocante feita na hora com recheios generosos.",
    tone: "bg-gold/25 text-crisp",
  },
  {
    icon: Beef,
    title: "Pratos do Dia & Executivos",
    text: "Churrasco no Prato, feijoada tradicional e pratos caseiros diários.",
    tone: "bg-accent text-accent-foreground",
  },
  {
    icon: IceCreamBowl,
    title: "Salgados & Açaí",
    text: "Coxinhas douradas, petiscos brasileiros e açaí cremoso.",
    tone: "bg-crisp/15 text-crisp",
  },
  {
    icon: PartyPopper,
    title: "Eventos & Grupos",
    text: "Almoços e jantares de grupo personalizados e serviço de Take-Away.",
    tone: "bg-navy/10 text-navy",
  },
];

export function OfferSection(): JSX.Element {
  return (
    <section aria-labelledby="oferta-titulo" className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-script text-xl text-crisp">O que oferecemos</p>
          <h2 id="oferta-titulo" className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">
            Sabores que Aproximam Portugal e o Brasil
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Da feira brasileira para a sua mesa em Valença: receitas de sempre, preparadas com
            ingredientes frescos e muito carinho.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OFFERS.map(({ icon: Icon, title, text, tone }) => (
            <li
              key={title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-lift"
            >
              <span
                className={`flex size-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${tone}`}
              >
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
