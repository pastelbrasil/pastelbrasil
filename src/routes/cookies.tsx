import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

const TITLE = "Política de Cookies — Pastel Brasil";
const DESCRIPTION = "Política de Cookies do website do Pastel Brasil.";

export const Route = createFileRoute("/cookies")({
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
      eyebrow="Informação legal"
      title="Política de Cookies"
      description="A informação sobre os cookies utilizados neste website vai ser publicada aqui."
    />
  );
}
