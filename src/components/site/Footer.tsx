import { Link } from "@tanstack/react-router";
import { Camera, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import type { JSX } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/site/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { LEGAL_ITEMS, NAV_ITEMS, OPENING_HOURS, SITE, whatsappUrl } from "@/lib/site";

const LINK_CLASS = "text-navy-foreground/75 transition-colors hover:text-gold";
const HEADING_CLASS = "font-display text-base font-bold text-navy-foreground";

export function Footer(): JSX.Element {
  return (
    <footer className="bg-navy-deep text-navy-foreground">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.1fr_1.2fr]">
        <div>
          <Logo className="h-24" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-foreground/75">
            Restaurante brasileiro em Valença do Minho: pastéis artesanais fritos na hora, pratos
            tradicionais e açaí, servidos com simpatia.
          </p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-navy-foreground/20 px-4 py-2 text-sm font-medium transition-colors hover:border-gold hover:text-gold"
          >
            <Camera className="size-4" aria-hidden="true" />
            {SITE.instagramHandle}
          </a>
        </div>

        <nav aria-label="Navegação rápida">
          <h2 className={HEADING_CLASS}>Navegação Rápida</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={LINK_CLASS}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={HEADING_CLASS}>Contactos e Morada</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <address className="not-italic text-navy-foreground/75">
                {SITE.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={SITE.phoneHref} className={LINK_CLASS}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-gold" />
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                Falar pelo WhatsApp
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <div className="text-navy-foreground/75">
                <span className="block font-semibold text-navy-foreground">
                  {OPENING_HOURS.openDaysLabel}
                </span>
                {OPENING_HOURS.slots.map((slot) => (
                  <span key={slot.label} className="block">
                    {slot.label}: {slot.time}
                  </span>
                ))}
                <span className="mt-1 block font-semibold text-navy-foreground">
                  {OPENING_HOURS.closedDayLabel}: {OPENING_HOURS.closedLabel}
                </span>
              </div>
            </li>
          </ul>
        </div>

        <nav aria-label="Informações legais">
          <h2 className={HEADING_CLASS}>Informações Legais</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {LEGAL_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={LINK_CLASS}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE.complaintsBookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${LINK_CLASS}`}
              >
                Livro de Reclamações Eletrónico
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <button
            type="button"
            className="mt-5 cursor-pointer rounded-full border border-navy-foreground/20 px-4 py-2 text-xs font-medium text-navy-foreground/75 transition-colors hover:border-gold hover:text-gold"
            onClick={() => {
              toast("Definições de cookies", {
                description: "A gestão de cookies ficará disponível numa próxima etapa do site.",
              });
            }}
          >
            Gerir Definições de Cookies
          </button>
        </nav>
      </div>

      <div className="border-t border-navy-foreground/10">
        <p className="container-site py-6 text-center text-xs text-navy-foreground/60">
          © 2026 Pastel Brasil — Valença do Minho. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
