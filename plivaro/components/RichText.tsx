import type { ReactNode } from "react";

// Marcações usadas em t.rich(). Ficam fora dos componentes para não serem
// recriadas a cada render.

/** <highlight>…</highlight>: trecho do título na cor de destaque (ver `.hl`). */
export const highlight = (chunks: ReactNode) => (
  <span className="hl">{chunks}</span>
);
