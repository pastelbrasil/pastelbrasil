import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { JSX } from "react";

import { Logo } from "@/components/site/Logo";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS, SITE, WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

const RESERVATION_URL = whatsappUrl(WHATSAPP_MESSAGES.reservation);

export function Navbar(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Pastel Brasil — página inicial"
          onClick={() => {
            setIsMenuOpen(false);
          }}
        >
          <Logo priority className="h-14 shrink-0 transition-transform hover:scale-105" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="font-display text-lg font-extrabold text-navy">Pastel Brasil</span>
            <span className="truncate text-xs font-medium text-muted-foreground">{SITE.town}</span>
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground"
                  activeProps={{ className: "bg-accent text-accent-foreground font-semibold" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="brand" className="hidden h-11 px-5 sm:inline-flex">
            <a href={RESERVATION_URL} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Fazer Reserva / WhatsApp
            </a>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-navy transition-colors hover:bg-accent lg:hidden"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="menu-mobile"
            onClick={() => {
              setIsMenuOpen((open) => !open);
            }}
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav
          id="menu-mobile"
          aria-label="Navegação móvel"
          className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-background lg:hidden"
        >
          <ul className="container-site flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-foreground/85 transition-colors hover:bg-accent"
                  activeProps={{ className: "bg-accent text-accent-foreground font-semibold" }}
                  onClick={() => {
                    setIsMenuOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button asChild variant="brand" size="xl" className="w-full">
                <a href={RESERVATION_URL} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Fazer Reserva / WhatsApp
                </a>
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
