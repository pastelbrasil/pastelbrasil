import type { JSX } from "react";

import { cn } from "@/lib/utils";

/** Logo original do Pastel Brasil (asset pastel-brasil-logo.webp). */
export const LOGO_URL =
  "/__l5e/assets-v1/22a06654-b3a1-4d1d-b886-4ee58999149b/pastel-brasil-logo.webp";

interface LogoProps {
  readonly className?: string;
  readonly priority?: boolean;
}

export function Logo({ className, priority = false }: LogoProps): JSX.Element {
  return (
    <img
      src={LOGO_URL}
      alt="Pastel Brasil"
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("h-14 w-auto object-contain", className)}
    />
  );
}
