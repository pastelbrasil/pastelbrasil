import { CarFront, Clock, MapPin, Navigation, Phone } from "lucide-react";
import type { JSX } from "react";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { OPENING_HOURS, SITE, WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

export function LocationSection(): JSX.Element {
  return (
    <section aria-labelledby="localizacao-titulo" className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-script text-xl text-crisp">Venha visitar-nos</p>
          <h2
            id="localizacao-titulo"
            className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl"
          >
            Localização & Horário
          </h2>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-3xl border border-border bg-card shadow-lift lg:grid-cols-[1.2fr_1fr]">
          <div className="p-7 sm:p-10">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">Morada</h3>
                  <address className="mt-1 text-sm leading-relaxed text-muted-foreground not-italic">
                    Av. Miguel Dantas 85, R/C, 4930-678 Valença, Portugal
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">Telefone / WhatsApp</h3>
                  <a
                    href={SITE.phoneHref}
                    className="mt-1 inline-block text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                  <CarFront className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">Estacionamento</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Estacionamento fácil mesmo em frente ao restaurante.
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="brand" size="xl">
                <a
                  href={whatsappUrl(WHATSAPP_MESSAGES.reservation)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Reservar Mesa
                </a>
              </Button>
              <Button asChild variant="navyOutline" size="xl">
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <Navigation />
                  Como Chegar
                </a>
              </Button>
            </div>
          </div>

          <div className="bg-navy-deep p-7 text-navy-foreground sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gold text-navy">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-extrabold">Horário</h3>
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-gold">
              {OPENING_HOURS.openDaysLabel}
            </p>
            <dl className="mt-2 divide-y divide-navy-foreground/15">
              {OPENING_HOURS.slots.map((slot) => (
                <div key={slot.label} className="flex items-center justify-between gap-4 py-4">
                  <dt className="text-base font-medium text-navy-foreground/80">{slot.label}</dt>
                  <dd className="font-display text-xl font-bold text-gold">{slot.time}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="text-base font-medium text-navy-foreground/80">
                  {OPENING_HOURS.closedDayLabel}
                </dt>
                <dd className="font-display text-xl font-bold text-navy-foreground/70">
                  {OPENING_HOURS.closedLabel}
                </dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-navy-foreground/70">
              Para grupos ou encomendas, fale connosco pelo WhatsApp com antecedência.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
