type SectionHeaderProps = {
  title: string;
  description?: string;
  tone?: "light" | "dark";
  id?: string;
};

/** Título da seção; com descrição, os dois ficam lado a lado em telas largas. */
export function SectionHeader({
  title,
  description,
  tone = "light",
  id,
}: Readonly<SectionHeaderProps>) {
  const dark = tone === "dark";
  return (
    <div
      className={`mb-12 grid gap-4 lg:mb-16 ${
        description ? "lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16" : ""
      }`}
    >
      <h2
        id={id}
        className={`font-display text-3xl font-extrabold leading-[1.05] text-balance sm:text-[2.6rem] ${
          dark ? "text-white" : "text-fg"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-xl text-lg ${dark ? "text-white/65" : "text-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
