import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

const TITLE = "Blog — Pastel Brasil, Valença do Minho";
const DESCRIPTION = "Novidades e histórias da cozinha brasileira no blog do Pastel Brasil.";

export const Route = createFileRoute("/blog")({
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
      eyebrow="Histórias e sabores"
      title="Blog"
      description="Novidades, curiosidades da cozinha brasileira e histórias do Pastel Brasil para ler com calma."
    />
  );
}
