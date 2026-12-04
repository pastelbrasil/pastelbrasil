import { Link } from "@tanstack/react-router";
import { ArrowRight, CarFront, ChefHat, MapPin, Star, Users } from "lucide-react";
import type { JSX } from "react";

import heroPasteis from "@/assets/hero-pasteis.jpg";
import { Logo } from "@/components/site/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { SITE, WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

const TRUST_ITEMS = [
  { icon: ChefHat, label: "Massa Caseira na Hora" },
  { icon: CarFront, label: "Estacionamento Fácil à Porta" },
  { icon: Users, label: "Almoços & Jantares de Grupo" },
];

export function HeroSection(): JSX.Element {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 -z-10 size-[32rem] rounded-full bg-gold/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-32 -z-10 size-[30rem] rounded-full bg-brand/15 blur-3xl"
      />

      <div className="container-site grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <div>
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-navy shadow-soft">
            <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="truncate">{SITE.addressShort}</span>
          </p>

          <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold text-navy sm:text-5xl lg:text-6xl">
            O Autêntico Sabor do <span className="text-primary">Brasil</span> em Valença do Minho
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Pastéis artesanais fritos na hora, picanha suculenta, feijoada tradicional e açaí
            cremoso — tudo servido num ambiente familiar e acolhedor, onde cada visita sabe a casa.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="brand" size="xl">
              <Link to="/ementa">
                Explorar a Ementa
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="navyOutline" size="xl">
              <a
                href={whatsappUrl(WHATSAPP_MESSAGES.order)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Pedir pelo WhatsApp
              </a>
            </Button>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card/80 px-4 py-3 text-sm font-semibold text-navy"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 rounded-[2.5rem] bg-gold"
          />
          <img
            src={heroPasteis}
            alt="Pastéis de feira dourados e estaladiços, um deles aberto com recheio de carne e queijo"
            width={1024}
            height={1280}
            fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-lift"
          />

          <div className="animate-float-soft absolute top-6 -left-3 flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-lift sm:-left-8">
            <span className="flex size-11 items-center justify-center rounded-full bg-gold text-navy">
              <Star className="size-5 fill-current" aria-hidden="true" />
            </span>
            <p className="leading-tight">
              <span className="block font-display text-2xl font-extrabold text-navy">
                4.9
                <span className="sr-only"> em 5 estrelas</span>
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                Avaliação dos clientes
              </span>
            </p>
          </div>

          <div className="absolute -right-2 -bottom-8 rounded-full bg-card p-2 shadow-lift sm:-right-6">
            <Logo className="h-28 sm:h-32" />
          </div>
        </div>
      </div>
    </section>
  );
}
