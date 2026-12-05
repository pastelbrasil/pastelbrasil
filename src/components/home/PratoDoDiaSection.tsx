import { Link } from "@tanstack/react-router";
import type { JSX } from "react";

import { PratoDoDiaCard, SemPratoHoje } from "@/components/prato/PratoDoDiaCard";
import { eDiaFechado, getPratoPorDia, nomeDoDia, usePratosDoDia } from "@/lib/pratoDoDia";
import { OPENING_HOURS } from "@/lib/site";

export function PratoDoDiaSection(): JSX.Element {
  const { pratos, hoje } = usePratosDoDia();
  const fechado = hoje !== null && eDiaFechado(hoje);
  const prato = hoje === null || fechado ? undefined : getPratoPorDia(pratos, hoje);

  return (
    <section aria-labelledby="prato-do-dia-titulo" className="bg-accent/40 py-16 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-script text-xl text-crisp">Fresco todos os dias</p>
          <h2
            id="prato-do-dia-titulo"
            className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl"
          >
            Prato do Dia
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {hoje === null
              ? "A preparar o prato de hoje..."
              : fechado
                ? `Hoje é ${nomeDoDia(hoje).toLowerCase()}: estamos fechados.`
                : `Hoje é ${nomeDoDia(hoje).toLowerCase()}: veja o que sai hoje da nossa cozinha.`}
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          {hoje === null ? (
            <div className="h-80 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />
          ) : fechado ? (
            <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
              <p className="font-display text-2xl font-bold text-navy">
                {OPENING_HOURS.closedDayLabel}: {OPENING_HOURS.closedLabel}
              </p>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                Funcionamos de {OPENING_HOURS.openDaysLabel.toLowerCase()}. Voltamos amanhã,
                segunda-feira, com um novo prato do dia.
              </p>
            </div>
          ) : prato ? (
            <PratoDoDiaCard prato={prato} diaLabel={`Hoje · ${nomeDoDia(hoje)}`} destaque />
          ) : (
            <SemPratoHoje />
          )}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/prato-do-dia"
            className="inline-flex items-center justify-center rounded-full border border-border bg-card px-5 py-2 text-sm font-semibold text-navy shadow-soft transition-colors hover:border-brand/40 hover:text-primary"
          >
            Ver os pratos da semana
          </Link>
        </div>
      </div>
    </section>
  );
}
