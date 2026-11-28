"use client";

import { useState } from "react";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  MAX_LENGTHS,
  PLANS,
  RESPONSE_CODES,
  formatPhone,
  validateProposal,
  type ErrorCode,
  type ProposalErrors,
  type ProposalField,
  type ResponseCode,
} from "@/lib/proposal";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const inputBase =
  "w-full rounded-xl border-[1.5px] bg-white px-3.5 py-3 text-[0.95rem] text-fg outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-4 focus:ring-brand/10";

function isResponseCode(value: unknown): value is ResponseCode {
  return RESPONSE_CODES.includes(value as ResponseCode);
}

export function ProposalForm() {
  const t = useTranslations("Form");
  const locale = useLocale();
  const [errors, setErrors] = useState<ProposalErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [phone, setPhone] = useState("");

  const sending = status.kind === "sending";
  // A máscara (11) 99999-9999 só faz sentido para números brasileiros.
  const maskPhone = locale === "pt-BR";
  const errorText = (code?: ErrorCode) => (code ? t(`errors.${code}`) : undefined);

  function clearError(field: ProposalField) {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));

    const result = validateProposal(input);
    if (!result.ok) {
      setErrors(result.errors);
      const first = Object.keys(result.errors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });

    try {
      const res = await fetch("/api/proposta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `website` é o campo isca anti-spam: humanos não o veem.
        body: JSON.stringify({
          ...result.data,
          website: input.website,
          locale,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        code?: unknown;
        fields?: ProposalErrors;
      };
      const code = isResponseCode(data.code) ? data.code : undefined;

      if (res.ok) {
        setStatus({ kind: "success", message: t("status.success") });
        form.reset();
        setPhone("");
      } else {
        if (data.fields) setErrors(data.fields);
        setStatus({
          kind: "error",
          message: t(`status.${code ?? "genericError"}`),
        });
      }
    } catch {
      setStatus({ kind: "error", message: t("status.connectionError") });
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label={t("ariaLabel")}
      className="reveal relative rounded-3xl border border-line bg-white p-6 shadow-[0_8px_40px_rgba(0,0,0,0.06)] sm:p-9"
    >
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Field id="name" label={t("name.label")} required error={errorText(errors.name)}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t("name.placeholder")}
            required
            maxLength={MAX_LENGTHS.name}
            onChange={() => clearError("name")}
            {...ariaError("name", errors.name)}
            className={`${inputBase} ${borderClass(errors.name)}`}
          />
        </Field>
        <Field id="company" label={t("company.label")}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={t("company.placeholder")}
            maxLength={MAX_LENGTHS.company}
            className={`${inputBase} ${borderClass()}`}
          />
        </Field>
        <Field id="email" label={t("email.label")} required error={errorText(errors.email)}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={t("email.placeholder")}
            required
            maxLength={MAX_LENGTHS.email}
            onChange={() => clearError("email")}
            {...ariaError("email", errors.email)}
            className={`${inputBase} ${borderClass(errors.email)}`}
          />
        </Field>
        <Field id="phone" label={t("phone.label")}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete={maskPhone ? "tel-national" : "tel"}
            inputMode="tel"
            placeholder={t("phone.placeholder")}
            maxLength={MAX_LENGTHS.phone}
            value={phone}
            onChange={(e) =>
              setPhone(maskPhone ? formatPhone(e.target.value) : e.target.value)
            }
            className={`${inputBase} ${borderClass()}`}
          />
        </Field>
      </div>

      <Field id="plan" label={t("plan.label")} required error={errorText(errors.plan)}>
        <select
          id="plan"
          name="plan"
          required
          defaultValue=""
          onChange={() => clearError("plan")}
          {...ariaError("plan", errors.plan)}
          className={`${inputBase} ${borderClass(errors.plan)} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20fill='none'%20stroke='%235f6675'%20stroke-width='2'%3E%3Cpath%20d='m4%206%204%204%204-4'/%3E%3C/svg%3E")] bg-position-[right_1rem_center] bg-no-repeat pr-10`}
        >
          <option value="" disabled>
            {t("plan.placeholder")}
          </option>
          {PLANS.map((p) => (
            <option key={p.value} value={p.value}>
              {t(`plans.${p.key}`)}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label={t("message.label")}>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={MAX_LENGTHS.message}
          placeholder={t("message.placeholder")}
          className={`${inputBase} ${borderClass()} min-h-28 resize-y`}
        />
      </Field>

      {/* Campo isca: escondido de pessoas, preenchido por robôs. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">{t("honeypot")}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-7 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-xl hover:shadow-brand/35 disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0"
      >
        {sending ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden />
            {t("sending")}
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden />
            {t("submit")}
          </>
        )}
      </button>

      <div aria-live="polite" role="status">
        {status.kind === "success" && (
          <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3.5 text-sm font-medium text-emerald-800">
            <CircleCheck className="size-5 shrink-0" aria-hidden />
            {status.message}
          </p>
        )}
        {status.kind === "error" && (
          <p className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3.5 text-sm font-medium text-red-800">
            <TriangleAlert className="size-5 shrink-0" aria-hidden />
            {status.message}
          </p>
        )}
      </div>

      <p className="mt-5 text-center text-xs text-muted">
        {t.rich("privacy", { link: privacyLink })}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: Readonly<{
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}>) {
  return (
    <div className="mb-5 flex flex-col">
      <label htmlFor={id} className="mb-1.5 text-sm font-semibold text-fg">
        {label}
        {required && (
          <span className="text-red-600" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <span id={`${id}-error`} className="mt-1.5 text-[0.8rem] font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}

function ariaError(id: string, error?: string) {
  return error
    ? { "aria-invalid": true as const, "aria-describedby": `${id}-error` }
    : {};
}

function borderClass(error?: string) {
  return error ? "border-red-400" : "border-line";
}

/** <link>…</link> do aviso de privacidade abaixo do botão de envio. */
function privacyLink(chunks: React.ReactNode) {
  return (
    <Link
      href="/politica-privacidade-cookies#privacidade"
      className="font-medium text-brand-dark underline-offset-2 hover:underline"
    >
      {chunks}
    </Link>
  );
}
