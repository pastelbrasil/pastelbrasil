import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

const TITLE = "Galeria — Pastel Brasil, Valença do Minho";
const DESCRIPTION =
  "Galeria de fotografias dos pratos e do espaço do Pastel Brasil em Valença do Minho.";

export const Route = createFileRoute("/galeria")({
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
      eyebrow="Um cheirinho do Brasil"
      title="Galeria"
      description="Fotografias dos nossos pratos, do espaço e dos momentos partilhados no Pastel Brasil."
    />
  );
}
