import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/site/PlaceholderPage";

const TITLE = "Política de Privacidade — Pastel Brasil";
const DESCRIPTION = "Política de Privacidade do website do Pastel Brasil.";

export const Route = createFileRoute("/privacidade")({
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
      title="Política de Privacidade"
      description="A informação sobre a forma como o Pastel Brasil trata os seus dados pessoais vai ser publicada aqui."
    />
  );
}
