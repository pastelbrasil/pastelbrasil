import type { JSX } from "react";

import { DISH_FALLBACKS, DISH_IMAGES } from "@/data/heroSlides";
import { cn } from "@/lib/utils";

interface LogoProps {
  readonly className?: string;
  readonly priority?: boolean;
}

export function Logo({ className, priority = false }: LogoProps): JSX.Element {
  return (
    <img
      src={DISH_IMAGES.churrascoNoPrato}
      alt="Pastel Brasil — Churrasco no Prato"
      width={640}
      height={640}
      loading={priority ? "eager" : "lazy"}
      onError={(event) => {
        const img = event.currentTarget;
        if (img.dataset.fallback !== "1") {
          img.dataset.fallback = "1";
          img.src = DISH_FALLBACKS.churrascoNoPrato;
        }
      }}
      className={cn("aspect-square h-14 w-auto rounded-full object-cover shadow-soft", className)}
    />
  );
}
