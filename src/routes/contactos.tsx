import { createFileRoute } from "@tanstack/react-router";
import { Clock } from "lucide-react";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";
import { OPENING_HOURS } from "@/lib/site";

const TITLE = "Contactos — Pastel Brasil, Valença do Minho";
const DESCRIPTION =
  "Contactos, morada e horário do restaurante Pastel Brasil em Valença do Minho. Aberto de segunda a sábado, domingo fechado.";

export const Route = createFileRoute("/contactos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PlaceholderPage
        eyebrow="Fale connosco"
        title="Contactos"
        description="Morada, horários, mapa e formas de contacto do Pastel Brasil reunidos numa só página."
      />
      <section aria-labelledby="horario-contactos" className="pb-16 sm:pb-24">
        <div className="container-site">
          <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Clock className="size-5" aria-hidden="true" />
              </span>
              <h2 id="horario-contactos" className="text-2xl font-extrabold text-navy">
                Horário
              </h2>
            </div>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-primary">
              {OPENING_HOURS.openDaysLabel}
            </p>
            <dl className="mt-2 divide-y divide-border">
              {OPENING_HOURS.slots.map((slot) => (
                <div key={slot.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-base text-muted-foreground">{slot.label}</dt>
                  <dd className="font-display text-lg font-bold text-navy">{slot.time}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-base text-muted-foreground">{OPENING_HOURS.closedDayLabel}</dt>
                <dd className="font-display text-lg font-bold text-muted-foreground">
                  {OPENING_HOURS.closedLabel}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
