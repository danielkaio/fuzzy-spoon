# syntax=docker/dockerfile:1

# Imagem de produção do site (Next.js em modo standalone).
#
#   docker build -t plivaro:1.0.0 \
#     --build-arg NEXT_PUBLIC_SITE_URL=https://plivaro.com \
#     --build-arg DEPLOYMENT_VERSION=1.0.0 .
#
# Segredos (RESEND_API_KEY etc.) NÃO entram aqui: são lidos em tempo de
# execução, das variáveis de ambiente do container.

ARG NODE_VERSION=22

# --- Dependências --------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# --- Build ---------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app

# NEXT_PUBLIC_* é embutida no JavaScript durante o build: mudar a URL do
# site exige gerar outra imagem.
ARG NEXT_PUBLIC_SITE_URL=https://plivaro.com
# Identifica a versão para o Next tratar rollouts com várias réplicas.
ARG DEPLOYMENT_VERSION=""
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    DEPLOYMENT_VERSION=$DEPLOYMENT_VERSION \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .
# public/ não está no git; garante que exista para o COPY do estágio final.
RUN mkdir -p public && npm run build

# --- Execução ------------------------------------------------------------
FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Usuário sem privilégios (uid fixo para o securityContext do Kubernetes).
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

# O standalone traz server.js e só os node_modules usados; os arquivos
# estáticos e public/ precisam ser copiados à parte.
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Pastas onde o Next grava cache em tempo de execução. No Kubernetes elas
# recebem volumes (emptyDir), porque o resto do disco é somente leitura.
RUN mkdir -p .next/cache .next/server/route-cache \
 && chown nextjs:nodejs .next/cache .next/server/route-cache

USER nextjs
EXPOSE 3000

# Forma exec: o node recebe o SIGTERM do Kubernetes direto e o Next
# termina as requisições em andamento antes de sair.
CMD ["node", "server.js"]
