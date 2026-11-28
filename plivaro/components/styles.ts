// Combinações de classes repetidas em vários componentes. Junte com as
// classes de layout de cada lugar (margem, largura...) usando template string.

/** Botão principal (fundo da marca), usado nos CTAs sobre o fundo escuro. */
export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/40";

/** Botão translúcido para o fundo escuro do topo das páginas. */
export const ghostButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20";

/**
 * Quadrado com o ícone na cor do serviço (`--c`, ver `serviceStyle`).
 * Tamanho e arredondamento ficam por conta de quem usa.
 */
export const serviceIconBox =
  "grid shrink-0 place-items-center bg-[color-mix(in_srgb,var(--c)_12%,transparent)] text-(--c)";

/** Card branco que ganha borda e sombra da marca no hover. */
export const hoverCard =
  "rounded-2xl border border-line bg-white transition duration-300 hover:border-brand/25 hover:shadow-card";
