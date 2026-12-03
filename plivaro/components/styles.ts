// Combinações de classes repetidas em vários componentes. Junte com as
// classes de layout de cada lugar (margem, largura...) usando template string.

/** Botão principal sobre o fundo azul do topo das páginas (amarelo). */
export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-mark px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-mark-dark";

/** Botão secundário, só com contorno, para o fundo azul do topo. */
export const ghostButton =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-white/45 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10";
