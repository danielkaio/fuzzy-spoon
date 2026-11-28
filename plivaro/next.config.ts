import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // Gera .next/standalone com um server.js e só as dependências usadas,
  // para a imagem Docker não precisar de node_modules inteiro.
  output: "standalone",
  // Com várias réplicas, um rollout mistura versões por alguns segundos; com
  // o mesmo id em todas as réplicas de uma versão, o Next recarrega a página
  // em vez de pedir arquivos que a réplica nova não tem. Vem do build (Dockerfile).
  // O Next só aceita letras, números, "-" e "_": "1.0.0" vira "1-0-0".
  deploymentId:
    process.env.DEPLOYMENT_VERSION?.replace(/[^a-zA-Z0-9_-]/g, "-") || undefined,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Mantém funcionando os links do site estático anterior.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/politica-privacidade-cookies.html",
        destination: "/politica-privacidade-cookies",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
