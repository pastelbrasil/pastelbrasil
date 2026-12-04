import { Heart, MapPinned, UsersRound } from "lucide-react";
import type { JSX } from "react";

import mascotsAsset from "@/assets/fezinho-juquinhas.webp.asset.json";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { WHATSAPP_MESSAGES, whatsappUrl } from "@/lib/site";

const POINTS = [
  {
    icon: Heart,
    text: "Atendimento próximo e simpático, como quem recebe amigos em casa.",
  },
  {
    icon: MapPinned,
    text: "Na Av. Miguel Dantas, junto ao ALDI de Valença — paragem certa para quem viaja entre Portugal e Espanha.",
  },
  {
    icon: UsersRound,
    text: "Mesas para famílias, jantares de amigos e almoços de grupo à medida.",
  },
];

export function StorySection(): JSX.Element {
  return (
    <section aria-labelledby="anfitrioes-titulo" className="bg-accent/60 py-16 sm:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[78%] rounded-[2.5rem] bg-linear-to-br from-brand to-primary shadow-lift"
          />
          <div
            aria-hidden="true"
            className="absolute top-[22%] right-6 size-24 rounded-full bg-gold/90"
          />
          <img
            src={mascotsAsset.url}
            alt="Os mascotes Fezinho e Juquinhas, de avental, a acenar com um sorriso"
            width={485}
            height={694}
            loading="lazy"
            className="relative mx-auto h-auto w-[78%] drop-shadow-2xl"
          />
          <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-card px-5 py-2 font-script text-lg whitespace-nowrap text-navy shadow-soft">
            Sejam bem-vindos!
          </p>
        </div>

        <div>
          <p className="font-script text-xl text-crisp">Os seus anfitriões</p>
          <h2 id="anfitrioes-titulo" className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">
            Conheça o Fezinho e a Juquinhas
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            São eles que dão as boas-vindas a quem entra no Pastel Brasil. Com um sorriso e um
            pastel acabado de fritar, fazem questão de que cada cliente se sinta em família — quer
            venha para um almoço rápido, quer para uma noite animada entre amigos.
          </p>

          <ul className="mt-6 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-soft">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="pt-1.5 text-sm leading-relaxed text-foreground/80">{text}</p>
              </li>
            ))}
          </ul>

          <Button asChild variant="brand" size="xl" className="mt-8 w-full sm:w-auto">
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.group)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Organizar Almoço de Grupo
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
