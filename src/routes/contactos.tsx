import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

const TITLE = "Contactos — Pastel Brasil, Valença do Minho";
const DESCRIPTION = "Contactos, morada e horário do restaurante Pastel Brasil em Valença do Minho.";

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
    <PlaceholderPage
      eyebrow="Fale connosco"
      title="Contactos"
      description="Morada, horários, mapa e formas de contacto do Pastel Brasil reunidos numa só página."
    />
  );
}
