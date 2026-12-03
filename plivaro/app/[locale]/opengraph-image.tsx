import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { site } from "@/lib/site";

const size = { width: 1200, height: 630 };

function resolveLocale(param: string): Locale {
  return hasLocale(routing.locales, param) ? param : routing.defaultLocale;
}

// Um `export const alt` seria igual em todos os idiomas; assim o texto
// alternativo vem de messages › OpenGraph.alt.
export async function generateImageMetadata({
  params,
}: {
  params: { locale: string };
}) {
  const t = await getTranslations({
    locale: resolveLocale(params.locale),
    namespace: "OpenGraph",
  });
  return [{ id: "default", alt: t("alt"), size, contentType: "image/png" }];
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale: resolveLocale(locale), namespace: "OpenGraph" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#fff",
          background: "#1e3bea",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
          <div style={{ fontSize: 48, fontWeight: 800 }}>{site.name}</div>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 3,
              background: "#ffe14d",
              marginBottom: 12,
            }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
            {t("titleStart")}&nbsp;
            <span style={{ color: "#ffe14d" }}>{t("titleHighlight")}</span>
            &nbsp;{t("titleEnd")}
          </div>
          <div style={{ fontSize: 30, color: "rgba(255,255,255,0.8)" }}>
            {t("subtitle")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
