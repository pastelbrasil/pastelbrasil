import { Link } from "@tanstack/react-router";
import { ArrowLeft, Hammer } from "lucide-react";
import type { JSX } from "react";

import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site";

interface PlaceholderPageProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

export function PlaceholderPage({
  eyebrow,
  title,
  description,
}: PlaceholderPageProps): JSX.Element {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 -z-10 size-96 rounded-full bg-gold/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-0 -z-10 size-96 rounded-full bg-brand/15 blur-3xl"
      />
      <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-script text-xl text-crisp">{eyebrow}</p>
        <h1 className="mt-2 text-4xl font-extrabold text-navy sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold bg-gold/20 px-5 py-2.5 text-sm font-semibold text-navy">
          <Hammer className="size-4" aria-hidden="true" />
          Em desenvolvimento na próxima etapa
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="navyOutline" size="xl">
            <Link to="/">
              <ArrowLeft />
              Voltar ao Início
            </Link>
          </Button>
          <Button asChild variant="brand" size="xl">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Falar pelo WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
