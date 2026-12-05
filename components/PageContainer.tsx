import type { ReactNode } from "react";
import { WIDE_BOX, PROSE_BOX } from "@/lib/layout";

/** Shared page content container. tier="wide" (default) = Stories container; tier="prose" = reading column on the same left edge. */
export default function PageContainer({ tier = "wide", children }: { tier?: "wide" | "prose"; children: ReactNode }) {
  return <div style={tier === "prose" ? PROSE_BOX : WIDE_BOX}>{children}</div>;
}
