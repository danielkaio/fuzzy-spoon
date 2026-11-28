import type { ReactNode } from "react";

// Marcações usadas em t.rich(). Ficam fora dos componentes para não serem
// recriadas a cada render.

/** <highlight>…</highlight>: trecho do título com o gradiente da marca. */
export const highlight = (chunks: ReactNode) => (
  <span className="text-gradient">{chunks}</span>
);
