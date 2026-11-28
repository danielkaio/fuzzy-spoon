/**
 * Regras do formulário de proposta, compartilhadas entre o navegador
 * (validação imediata) e a rota /api/proposta (validação definitiva).
 *
 * Os erros são códigos, não frases: cada idioma traduz em
 * messages › Form.errors.
 */

/** `value` é o que chega no e-mail; o texto exibido vem de messages › Form.plans. */
export const PLANS = [
  { value: "Starter", key: "starter" },
  { value: "Pro", key: "pro" },
  { value: "Enterprise", key: "enterprise" },
  { value: "Não sei ainda", key: "undecided" },
] as const;

export type Plan = (typeof PLANS)[number]["value"];

export type Proposal = {
  name: string;
  company: string;
  email: string;
  phone: string;
  plan: Plan;
  message: string;
};

export type ProposalField = keyof Proposal;
export type ErrorCode = "nameTooShort" | "invalidEmail" | "invalidPlan";
export type ProposalErrors = Partial<Record<ProposalField, ErrorCode>>;

/** Respostas da rota /api/proposta, traduzidas em messages › Form.status. */
export const RESPONSE_CODES = [
  "success",
  "invalidRequest",
  "rateLimited",
  "invalidFields",
  "sendingUnavailable",
  "sendFailed",
] as const;
export type ResponseCode = (typeof RESPONSE_CODES)[number];

/** Tamanho máximo de cada campo; o formulário usa os mesmos valores em `maxLength`. */
export const MAX_LENGTHS: Record<ProposalField, number> = {
  name: 120,
  company: 120,
  email: 254,
  phone: 30,
  plan: 40,
  message: 2000,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanText(value: unknown, field: ProposalField): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, MAX_LENGTHS[field]);
}

export function validateProposal(
  input: Record<string, unknown>,
):
  | { ok: true; data: Proposal }
  | { ok: false; errors: ProposalErrors } {
  const name = cleanText(input.name, "name");
  const company = cleanText(input.company, "company");
  const email = cleanText(input.email, "email");
  const phone = cleanText(input.phone, "phone");
  const plan = cleanText(input.plan, "plan");
  const message = cleanText(input.message, "message");

  const errors: ProposalErrors = {};
  if (name.length < 2) errors.name = "nameTooShort";
  if (!EMAIL_REGEX.test(email)) errors.email = "invalidEmail";
  if (!PLANS.some((p) => p.value === plan)) errors.plan = "invalidPlan";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: { name, company, email, phone, plan: plan as Plan, message },
  };
}

/** Formata um telefone brasileiro enquanto o usuário digita. */
export function formatPhone(value: string): string {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10)
    return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
