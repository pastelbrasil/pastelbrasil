import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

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

function Page() {
  return (
    <PlaceholderPage
      eyebrow="Fresco todos os dias"
      title="Prato do Dia"
      description="Aqui vai poder consultar o prato do dia e os menus executivos do Pastel Brasil, atualizados diariamente."
    />
  );
}
