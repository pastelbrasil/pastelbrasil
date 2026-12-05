export type NavPath = "/" | "/ementa" | "/prato-do-dia" | "/galeria" | "/blog" | "/contactos";
export type LegalPath = "/privacidade" | "/cookies" | "/termos";

interface NavItem {
  readonly to: NavPath;
  readonly label: string;
}

interface LegalItem {
  readonly to: LegalPath;
  readonly label: string;
}

export const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { to: "/", label: "Início" },
  { to: "/ementa", label: "Ementa" },
  { to: "/prato-do-dia", label: "Prato do Dia" },
  { to: "/galeria", label: "Galeria" },
  { to: "/blog", label: "Blog" },
  { to: "/contactos", label: "Contactos" },
];

export const LEGAL_ITEMS: ReadonlyArray<LegalItem> = [
  { to: "/privacidade", label: "Política de Privacidade" },
  { to: "/cookies", label: "Política de Cookies" },
  { to: "/termos", label: "Termos e Condições" },
];

export const SITE = {
  name: "Pastel Brasil",
  town: "Valença do Minho",
  addressShort: "Av. Miguel Dantas 85 • Valença do Minho",
  addressLines: ["Av. Miguel Dantas 85, R/C", "4930-678 Valença, Portugal"],
  phoneDisplay: "+351 914 726 574",
  phoneHref: "tel:+351914726574",
  whatsappNumber: "351914726574",
  instagramHandle: "@pastel_brasill",
  instagramUrl: "https://www.instagram.com/pastel_brasill/",
  complaintsBookUrl: "https://www.livroreclamacoes.pt/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Pastel+Brasil%2C+Av.+Miguel+Dantas+85%2C+4930-678+Valen%C3%A7a",
} as const;

/**
 * Horário de funcionamento: funciona de segunda a sábado, domingo é fechado.
 * Dias seguem Date.getDay (0 = domingo).
 */
export const OPENING_HOURS = {
  openDaysLabel: "Segunda a Sábado",
  closedDayLabel: "Domingo",
  closedLabel: "Fechado",
  slots: [
    { label: "Almoço", time: "12h00 – 15h00" },
    { label: "Jantar", time: "18h00 – 22h00" },
  ],
  closedWeekdays: [0],
} as const;

/** Indica se o restaurante está fechado no dia da semana indicado (0 = domingo). */
export function isClosedWeekday(day: number): boolean {
  return (OPENING_HOURS.closedWeekdays as ReadonlyArray<number>).includes(day);
}

export const WHATSAPP_MESSAGES = {
  reservation: "Olá! Gostaria de fazer uma reserva no Pastel Brasil.",
  order: "Olá! Gostaria de fazer uma encomenda no Pastel Brasil.",
  group:
    "Olá! Gostaria de organizar um almoço de grupo no Pastel Brasil. Podem indicar-me a disponibilidade e as opções de menu?",
} as const;

/**
 * WhatsApp chat link for the restaurant.
 * @param message Text pre-filled in the chat; omitted or blank opens an empty chat.
 * @returns The wa.me URL.
 */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  if (message === undefined || message.trim() === "") {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
