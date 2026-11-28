import { Resend } from "resend";
import { validateProposal, type Proposal, type ResponseCode } from "@/lib/proposal";
import { site } from "@/lib/site";

/**
 * Variáveis de ambiente (mesmas do site anterior):
 *   RESEND_API_KEY   chave da API do Resend (obrigatória)
 *   EMAIL_TO         destinatário (ou PLIVARO_EMAIL_TO)
 *   EMAIL_CC         cópia (opcional)
 *   FROM_EMAIL       remetente verificado no Resend
 *
 * As respostas trazem um `code` (ver RESPONSE_CODES em lib/proposal.ts);
 * o formulário traduz o código no idioma do visitante.
 */

// Limite simples por IP. Em ambiente serverless vale por instância,
// então funciona como freio contra abuso, não como garantia absoluta.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  submissions.set(ip, recent);
  if (submissions.size > 5000) submissions.clear();
  return recent.length > MAX_SUBMISSIONS;
}

function respond(code: ResponseCode, status = 200, extra: object = {}) {
  return Response.json({ success: status < 400, code, ...extra }, { status });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return respond("invalidRequest", 400);
  }

  // Robôs costumam preencher o campo isca; fingimos sucesso para não dar pistas.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return respond("success");
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "desconhecido";
  if (isRateLimited(ip)) {
    return respond("rateLimited", 429);
  }

  const result = validateProposal(body);
  if (!result.ok) {
    return respond("invalidFields", 400, { fields: result.errors });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.EMAIL_TO || process.env.PLIVARO_EMAIL_TO;
  if (!apiKey || !to) {
    console.error("[proposta] RESEND_API_KEY ou EMAIL_TO não configurados.");
    return respond("sendingUnavailable", 500);
  }

  const data = result.data;
  const cc = process.env.EMAIL_CC;
  // Idioma em que o visitante viu o site, para responder na mesma língua.
  const siteLanguage = body.locale === "en" ? "Inglês" : "Português";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || `${site.name} <noreply@plivaro.com>`,
      to,
      ...(cc ? { cc } : {}),
      replyTo: data.email,
      subject: `Nova proposta - ${data.name} — ${data.plan}`.replace(/[\r\n]+/g, " "),
      html: buildEmailHtml(data, siteLanguage),
      text: buildEmailText(data, siteLanguage),
    });
    if (error) throw new Error(error.message);

    return respond("success");
  } catch (err) {
    console.error("[proposta] Falha no envio:", err instanceof Error ? err.message : err);
    return respond("sendFailed", 502);
  }
}

/** Rótulos do e-mail, que é sempre em português (vai para a equipe). */
const LABELS: [keyof Proposal, string][] = [
  ["name", "Nome"],
  ["company", "Empresa"],
  ["email", "E-mail"],
  ["phone", "Telefone"],
  ["plan", "Plano"],
  ["message", "Mensagem"],
];

function buildEmailText(data: Proposal, siteLanguage: string): string {
  return [
    ...LABELS.map(([field, label]) => `${label}: ${data[field] || "—"}`),
    `Idioma do site: ${siteLanguage}`,
  ].join("\n");
}

function buildEmailHtml(data: Proposal, siteLanguage: string): string {
  const receivedAt = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const rows = LABELS.map(([field, label], i) => {
    const raw = data[field];
    let value = raw ? escapeHtml(raw).replace(/\n/g, "<br/>") : "—";
    if (field === "email") {
      value = `<a href="mailto:${escapeHtml(raw)}" style="color:#6C63FF;">${value}</a>`;
    }
    if (field === "plan") {
      value = `<span style="background:#f0eeff;color:#6C63FF;padding:3px 10px;border-radius:20px;font-weight:600;">${value}</span>`;
    }
    const border = i > 0 ? "border-top:1px solid #f0f0f0;" : "";
    return `<tr style="${border}"><td style="padding:10px 0;color:#888;font-weight:600;width:120px;vertical-align:top;">${label}</td><td style="padding:10px 0;">${value}</td></tr>`;
  }).join("") +
    `<tr style="border-top:1px solid #f0f0f0;"><td style="padding:10px 0;color:#888;font-weight:600;width:120px;vertical-align:top;">Idioma do site</td><td style="padding:10px 0;">${siteLanguage}</td></tr>`;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#f4f4f8;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.08);">
    <div style="background:linear-gradient(135deg,#6C63FF,#3B37CE);padding:32px 40px;">
      <h1 style="color:#fff;margin:0;font-size:22px;">📩 Nova solicitação</h1>
      <p style="color:rgba(255,255,255,.8);margin:4px 0 0;">Recebida em ${receivedAt}</p>
    </div>
    <div style="padding:32px 40px;">
      <table style="width:100%;border-collapse:collapse;font-size:15px;">${rows}</table>
    </div>
  </div>
</body>
</html>`;
}
