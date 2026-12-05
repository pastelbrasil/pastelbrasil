import { createFileRoute } from "@tanstack/react-router";

import { HeroSection } from "@/components/home/HeroSection";
import { HighlightsSection } from "@/components/home/HighlightsSection";
import { LocationSection } from "@/components/home/LocationSection";
import { OfferSection } from "@/components/home/OfferSection";
import { PratoDoDiaSection } from "@/components/home/PratoDoDiaSection";
import { StorySection } from "@/components/home/StorySection";

const TITLE = "Pastel Brasil — Restaurante Brasileiro em Valença do Minho";
const DESCRIPTION =
  "Pastéis artesanais fritos na hora, picanha, feijoada e açaí na Av. Miguel Dantas 85, em Valença do Minho. Reservas e encomendas pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <OfferSection />
      <PratoDoDiaSection />
      <StorySection />
      <HighlightsSection />
      <LocationSection />
    </>
  );
}
