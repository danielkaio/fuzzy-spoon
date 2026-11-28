// Usado pelas probes do Kubernetes (liveness/readiness). Não depende de
// nada externo: só confirma que o servidor Node está respondendo.
export function GET() {
  return Response.json({ status: "ok" });
}
