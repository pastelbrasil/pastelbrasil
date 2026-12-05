import { createFileRoute } from "@tanstack/react-router";
import { UtensilsCrossed } from "lucide-react";

import { PratoDoDiaCard, SemPratoHoje } from "@/components/prato/PratoDoDiaCard";
import { DIAS_SEMANA, getPratoPorDia, nomeDoDia, usePratosDoDia } from "@/lib/pratoDoDia";

const TITLE = "Prato do Dia — Pastel Brasil, Valença do Minho";
const DESCRIPTION =
  "Prato do dia e menus executivos do restaurante Pastel Brasil em Valença do Minho.";

export const Route = createFileRoute("/prato-do-dia")({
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

function DiaSemPrato({ nome }: { nome: string }) {
  return (
    <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-6 text-center">
      <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy">{nome}</span>
      <UtensilsCrossed className="mt-4 size-8 text-muted-foreground" aria-hidden="true" />
      <p className="mt-3 text-sm text-muted-foreground">Sem prato do dia</p>
    </div>
  );
}

function Page() {
  const { pratos, hoje } = usePratosDoDia();
  const pratoHoje = hoje === null ? undefined : getPratoPorDia(pratos, hoje);

  return (
    <>
      <section className="bg-navy py-14 text-navy-foreground sm:py-20">
        <div className="container-site text-center">
          <p className="font-script text-xl text-gold">Fresco todos os dias</p>
          <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Prato do Dia</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-navy-foreground/80">
            Cada dia da semana tem o seu prato caseiro brasileiro. Consulte o prato de hoje e
            planeie já a sua próxima visita ao Pastel Brasil.
          </p>
        </div>
      </section>

      <section aria-labelledby="hoje-titulo" className="py-12 sm:py-16">
        <div className="container-site">
          <h2 id="hoje-titulo" className="text-center text-2xl font-extrabold text-navy sm:text-3xl">
            {hoje === null ? "Prato de hoje" : `Hoje, ${nomeDoDia(hoje).toLowerCase()}`}
          </h2>
          <div className="mx-auto mt-8 max-w-5xl">
            {hoje === null ? (
              <div className="h-80 animate-pulse rounded-2xl bg-muted" aria-hidden="true" />
            ) : pratoHoje ? (
              <PratoDoDiaCard prato={pratoHoje} diaLabel={`Hoje · ${nomeDoDia(hoje)}`} destaque />
            ) : (
              <SemPratoHoje />
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="semana-titulo" className="bg-muted/50 py-12 sm:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-script text-xl text-crisp">A nossa semana</p>
            <h2 id="semana-titulo" className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">
              Pratos da Semana
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              De segunda a domingo, sabe sempre o que o espera.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIAS_SEMANA.map((dia) => {
              const prato = getPratoPorDia(pratos, dia.valor);
              const eHoje = hoje === dia.valor;
              return (
                <li
                  key={dia.valor}
                  className={
                    eHoje
                      ? "rounded-2xl ring-2 ring-brand ring-offset-2 ring-offset-background"
                      : undefined
                  }
                >
                  {prato ? (
                    <PratoDoDiaCard
                      prato={prato}
                      diaLabel={eHoje ? `Hoje · ${dia.nome}` : dia.nome}
                    />
                  ) : (
                    <DiaSemPrato nome={eHoje ? `Hoje · ${dia.nome}` : dia.nome} />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
