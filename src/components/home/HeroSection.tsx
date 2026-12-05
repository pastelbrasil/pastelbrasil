import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CarFront,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { JSX } from "react";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { HERO_SLIDES } from "@/data/heroSlides";
import { SITE, WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5500;

const TRUST_ITEMS = [
  { icon: ChefHat, label: "Massa Caseira na Hora" },
  { icon: CarFront, label: "Estacionamento Fácil à Porta" },
  { icon: Users, label: "Almoços & Jantares de Grupo" },
];

export function HeroSection(): JSX.Element {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) {
      return;
    }
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || reducedMotion) {
      return;
    }
    const id = window.setInterval(() => {
      api.scrollNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [api, paused, reducedMotion, selected]);

  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <Carousel
        setApi={setApi}
        opts={{ loop: true, duration: reducedMotion ? 0 : 30 }}
        className="w-full"
        aria-label="Destaques do Pastel Brasil"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <CarouselContent className="ml-0">
          {HERO_SLIDES.map((slide, index) => {
            const active = index === selected;
            const TitleTag = index === 0 ? "h1" : "h2";
            return (
              <CarouselItem
                key={slide.id}
                className="pl-0"
                aria-label={`${index + 1} de ${HERO_SLIDES.length}`}
                inert={!active}
              >
                <div className="relative h-[38rem] overflow-hidden sm:h-[40rem] lg:h-[44rem]">
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    width={1920}
                    height={1080}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    onError={(event) => {
                      const img = event.currentTarget;
                      if (slide.fallback && img.dataset.fallback !== "1") {
                        img.dataset.fallback = "1";
                        img.src = slide.fallback;
                      }
                    }}
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-transform duration-[6000ms] ease-out motion-reduce:transition-none",
                      active ? "scale-105" : "scale-100",
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-r from-navy-deep/95 via-navy-deep/70 to-navy-deep/20"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-navy-deep/90 to-transparent"
                  />

                  <div className="container-site relative flex h-full flex-col justify-center pt-8 pb-28">
                    <div
                      className={cn(
                        "max-w-2xl transition-all duration-700 ease-out motion-reduce:transition-none",
                        active ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                      )}
                    >
                      <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-navy-foreground/20 bg-navy-foreground/10 px-4 py-2 text-sm font-medium text-navy-foreground backdrop-blur">
                        <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
                        <span className="truncate">{SITE.addressShort}</span>
                      </p>

                      <p className="mt-6 font-script text-2xl text-gold sm:text-3xl">
                        {slide.eyebrow}
                      </p>

                      <TitleTag className="mt-2 text-4xl leading-[1.05] font-extrabold text-navy-foreground sm:text-5xl lg:text-6xl">
                        {slide.title} <span className="text-gold">{slide.highlight}</span>
                      </TitleTag>

                      <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-foreground/85">
                        {slide.phrase}
                      </p>

                      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button asChild variant="brand" size="xl">
                          <Link to="/ementa">
                            Explorar a Ementa
                            <ArrowRight />
                          </Link>
                        </Button>
                        <Button
                          asChild
                          variant="outline"
                          size="xl"
                          className="border-navy-foreground/50 bg-navy-foreground/10 text-navy-foreground backdrop-blur hover:bg-navy-foreground hover:text-navy"
                        >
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
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <div className="pointer-events-none absolute inset-x-0 top-6 hidden lg:block">
          <div className="container-site flex justify-end">
            <div className="animate-float-soft pointer-events-auto flex items-center gap-3 rounded-2xl bg-card px-4 py-3 shadow-lift">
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
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-8">
          <div className="container-site flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Ir para o slide ${index + 1}: ${slide.eyebrow}`}
                  aria-current={index === selected ? "true" : undefined}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none",
                    index === selected
                      ? "w-10 bg-gold"
                      : "w-2.5 bg-navy-foreground/50 hover:bg-navy-foreground/80",
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => api?.scrollPrev()}
                aria-label="Slide anterior"
                className="flex size-11 items-center justify-center rounded-full border border-navy-foreground/30 bg-navy-foreground/10 text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground hover:text-navy focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => api?.scrollNext()}
                aria-label="Próximo slide"
                className="flex size-11 items-center justify-center rounded-full border border-navy-foreground/30 bg-navy-foreground/10 text-navy-foreground backdrop-blur transition-colors hover:bg-navy-foreground hover:text-navy focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Carousel>

      <div className="bg-background">
        <ul className="container-site grid gap-3 py-6 sm:grid-cols-3">
          {TRUST_ITEMS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 text-sm font-semibold text-navy shadow-soft"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
