import type { JSX } from "react";

import logoAsset from "@/assets/pastel-brasil-logo.webp.asset.json";
import { cn } from "@/lib/utils";

interface LogoProps {
  readonly className?: string;
  readonly priority?: boolean;
}

export function Logo({ className, priority = false }: LogoProps): JSX.Element {
  return (
    <img
      src={logoAsset.url}
      alt="Pastel Brasil"
      width={637}
      height={640}
      loading={priority ? "eager" : "lazy"}
      className={cn("h-14 w-auto", className)}
    />
  );
}
