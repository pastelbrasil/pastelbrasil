import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

const TITLE = "Ementa — Pastel Brasil, Valença do Minho";
const DESCRIPTION =
  "Ementa do Pastel Brasil em Valença do Minho: pastéis de feira, salgados, pratos brasileiros e açaí.";

export const Route = createFileRoute("/ementa")({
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
      eyebrow="A nossa carta"
      title="Ementa"
      description="Pastéis de feira, salgados, pratos tradicionais brasileiros, açaí e bebidas — a ementa completa do Pastel Brasil vai ficar disponível aqui."
    />
  );
}
