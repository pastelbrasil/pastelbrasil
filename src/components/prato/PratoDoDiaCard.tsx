import { Link } from "@tanstack/react-router";
import { CalendarDays, MessageCircle, UtensilsCrossed } from "lucide-react";
import { useEffect, useRef, useState, type JSX } from "react";

import type { PratoDoDia } from "@/data/pratosDoDia";
import { formatarPreco, imagensDoPrato, LOGO_FALLBACK } from "@/lib/pratoDoDia";
import { whatsappUrl } from "@/lib/site";

interface PratoDoDiaCardProps {
  prato: PratoDoDia;
  diaLabel?: string;
  destaque?: boolean;
}

interface PratoImagemProps {
  candidatos: string[];
  nome: string;
}

function PratoImagem({ candidatos, nome }: PratoImagemProps): JSX.Element {
  const [indice, setIndice] = useState(0);
  const ref = useRef<HTMLImageElement>(null);
  const src = candidatos[indice];

  function avancar() {
    setIndice((i) => i + 1);
  }

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setIndice((i) => i + 1);
    }
  }, [src]);

  if (!src) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-accent text-accent-foreground">
        <UtensilsCrossed className="size-12" aria-hidden="true" />
      </div>
    );
  }

  const eLogo = src === LOGO_FALLBACK;

  return (
    <div className={`absolute inset-0 ${eLogo ? "flex items-center justify-center bg-accent p-8" : ""}`}>
      <img
        ref={ref}
        key={src}
        src={src}
        alt={eLogo ? `${nome} — Pastel Brasil` : `${nome} — prato do dia do Pastel Brasil`}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={avancar}
        className={
          eLogo
            ? "max-h-full max-w-[70%] object-contain"
            : "absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        }
      />
    </div>
  );
}

export function PratoDoDiaCard({
  prato,
  diaLabel,
  destaque = false,
}: PratoDoDiaCardProps): JSX.Element {
  const mensagem = `Olá! Gostaria de encomendar o prato do dia: ${prato.nome}.`;
  const candidatos = imagensDoPrato(prato);
  const chaveImagem = `${prato.id}|${candidatos.join("|")}`;

  return (
    <article
      className={`group h-full overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:shadow-lift ${destaque ? "grid md:grid-cols-2" : "flex flex-col"}`}
    >
      <div
        className={`relative overflow-hidden bg-muted ${destaque ? "aspect-[4/3] md:aspect-auto md:min-h-80" : "aspect-[16/10]"}`}
      >
        <PratoImagem key={chaveImagem} candidatos={candidatos} nome={prato.nome} />
        {diaLabel ? (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-navy shadow-soft">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {diaLabel}
          </span>
        ) : null}
      </div>
      <div className={`flex flex-1 flex-col ${destaque ? "p-6 sm:p-8" : "p-5"}`}>
        {destaque ? (
          <p className="font-script text-lg text-crisp">Prato do Dia</p>
        ) : null}
        <h3
          className={`font-extrabold text-navy ${destaque ? "mt-1 text-3xl sm:text-4xl" : "text-xl"}`}
        >
          {prato.nome}
        </h3>
        {prato.descricao ? (
          <p
            className={`mt-3 leading-relaxed text-muted-foreground ${destaque ? "text-base" : "text-sm"}`}
          >
            {prato.descricao}
          </p>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <span className="text-2xl font-extrabold text-primary">
            {formatarPreco(prato.preco)}
          </span>
          <a
            href={whatsappUrl(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Encomendar
          </a>
        </div>
      </div>
    </article>
  );
}

export function SemPratoHoje(): JSX.Element {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center shadow-soft">
      <UtensilsCrossed className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
      <p className="mt-4 text-xl font-bold text-navy">Sem prato do dia hoje</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Mas a nossa ementa completa está à sua espera.
      </p>
      <Link
        to="/ementa"
        className="mt-5 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Ver a ementa
      </Link>
    </div>
  );
}
