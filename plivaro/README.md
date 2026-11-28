# Plivaro

Site da Plivaro em React, com Next.js (App Router), TypeScript e Tailwind CSS.

## Rodando localmente

```bash
cp .env.example .env.local   # preencha as chaves
npm install
npm run dev                  # http://localhost:3000
```

## Variáveis de ambiente

| Variável               | Para que serve                                        |
| ---------------------- | ----------------------------------------------------- |
| `RESEND_API_KEY`       | Chave da API do Resend, usada para enviar a proposta. |
| `EMAIL_TO`             | Quem recebe as propostas. Aceita `PLIVARO_EMAIL_TO`.  |
| `EMAIL_CC`             | Cópia opcional.                                       |
| `FROM_EMAIL`           | Remetente verificado no Resend.                       |
| `NEXT_PUBLIC_SITE_URL` | Domínio canônico. Padrão: `https://plivaro.com`.      |

## Estrutura

- `app/[locale]/page.tsx` monta a página inicial a partir dos componentes em `components/`.
- `app/[locale]/servicos/[slug]/page.tsx` é a página de cada serviço; as seções ficam em `components/service/`.
- `app/[locale]/politica-privacidade-cookies/` é a página de privacidade e cookies.
- `app/api/proposta/route.ts` valida o formulário e envia o e-mail pelo Resend.
- `messages/<idioma>.json` tem todos os textos do site (pt-BR e en).
- `lib/site.ts` concentra os dados que não mudam com o idioma: serviços, etapas, links e contatos.
- `lib/proposal.ts` tem os planos e a validação usada no navegador e no servidor.
- `components/styles.ts` reúne as combinações de classes repetidas (botões, cards, ícones).
- `app/sitemap.ts`, `app/robots.ts` e `app/[locale]/opengraph-image.tsx` cuidam do SEO.

Nomes no código e chaves de tradução ficam em inglês; URLs, âncoras (`#proposta`)
e textos do site ficam em português.

## Deploy na Vercel

Aponte o **Root Directory** do projeto para `plivaro/` e cadastre as variáveis
acima. Os endereços antigos `/index.html` e `/politica-privacidade-cookies.html`
redirecionam para as novas rotas.

## Docker e Kubernetes

O `Dockerfile` gera uma imagem com o servidor standalone do Next (porta 3000,
usuário sem root). `NEXT_PUBLIC_SITE_URL` entra no build; os segredos entram só
na execução.

```bash
# dentro de plivaro/
docker build -t REGISTRY/plivaro:1.0.0 \
  --build-arg NEXT_PUBLIC_SITE_URL=https://plivaro.com \
  --build-arg DEPLOYMENT_VERSION=1.0.0 .
docker push REGISTRY/plivaro:1.0.0

kubectl create namespace plivaro
kubectl -n plivaro create secret generic plivaro-secrets \
  --from-literal=RESEND_API_KEY=re_xxx \
  --from-literal=EMAIL_TO=voce@plivaro.com.br \
  --from-literal=EMAIL_CC=

# ajuste a imagem em k8s/kustomization.yaml e o host em k8s/ingress.yaml
kubectl apply -k k8s/
```

- `GET /api/health` responde às probes de liveness e readiness.
- Use um `DEPLOYMENT_VERSION` diferente a cada versão: durante o rollout, o Next
  recarrega a página em vez de pedir arquivos que a outra réplica não tem.
- O limite de envios do formulário (5 a cada 10 min por IP) fica na memória de
  cada pod. Com 2 réplicas, um IP consegue até o dobro.
