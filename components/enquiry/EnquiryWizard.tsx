"use client";

import { useMemo, useState, useTransition } from "react";
import { Button } from "@/components/brand/Button";
import { submitEnquiry } from "@/lib/enquiry/actions";
import {
  enquiryIntentions,
  intentionLabels,
  volumeFrequencies,
  volumeUnits,
  type EnquiryInput,
} from "@/lib/enquiry/schema";
import { site } from "@/content/site";

type Step = 1 | 2 | 3;

type Props = {
  initialIntention?: string;
};

function createIdempotencyKey() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `enq-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const emptyForm: EnquiryInput = {
  intention: "sourcing",
  destinationRegion: "",
  requirements: "",
  volumeAmount: "",
  volumeUnit: "not-determined",
  volumeFrequency: "not-determined",
  preferredFormat: "",
  buyerRole: "",
  desiredStartDate: "",
  company: "",
  contactName: "",
  email: "",
  phone: "",
  marketingConsent: false,
  website: "",
  idempotencyKey: "",
};

export function EnquiryWizard({ initialIntention }: Props) {
  const startingIntention = enquiryIntentions.includes(
    initialIntention as (typeof enquiryIntentions)[number],
  )
    ? (initialIntention as EnquiryInput["intention"])
    : "sourcing";

  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<EnquiryInput>({
    ...emptyForm,
    intention: startingIntention,
    idempotencyKey: createIdempotencyKey(),
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusTone, setStatusTone] = useState<"ok" | "error" | null>(null);
  const [pending, startTransition] = useTransition();

  const progressLabel = useMemo(() => {
    if (step === 1) return "Step 1 of 3 · Intention";
    if (step === 2) return "Step 2 of 3 · Requirements";
    return "Step 3 of 3 · Contact & review";
  }, [step]);

  function update<K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function goNext() {
    setFieldErrors({});
    setStatusMessage(null);
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      const errors: Record<string, string[]> = {};
      if (form.destinationRegion.trim().length < 2) {
        errors.destinationRegion = ["Destination region is required"];
      }
      if (form.requirements.trim().length < 10) {
        errors.requirements = [
          "Please share a brief description of your needs",
        ];
      }
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        return;
      }
      setStep(3);
    }
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFieldErrors({});
    setStatusMessage(null);

    startTransition(async () => {
      const result = await submitEnquiry(form);

      if (result.status === "validation_error") {
        setStatusTone("error");
        setStatusMessage(result.message);
        setFieldErrors(result.fieldErrors ?? {});
        return;
      }

      if (result.status === "accepted") {
        setStatusTone("ok");
        setStatusMessage(result.message);
        setForm((prev) => ({
          ...emptyForm,
          intention: prev.intention,
          idempotencyKey: createIdempotencyKey(),
        }));
        setStep(1);
        return;
      }

      setStatusTone("error");
      setStatusMessage(result.message);
    });
  }

  return (
    <div className="border border-ink/10 bg-paper p-6 shadow-[0_24px_80px_rgba(7,11,18,0.06)] sm:p-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ember">
          {progressLabel}
        </p>
        <p className="text-xs text-ink/45">Fields marked * are required</p>
      </div>

      <form className="space-y-6" onSubmit={onSubmit} noValidate>
        <input
          type="text"
          name="website"
          value={form.website ?? ""}
          onChange={(e) => update("website", e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {step === 1 ? (
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-ink">
              What brings you here?
            </legend>
            <div className="grid gap-3">
              {enquiryIntentions.map((intention) => (
                <label
                  key={intention}
                  className={`flex cursor-pointer items-start gap-3 border px-4 py-3 ${
                    form.intention === intention
                      ? "border-ink bg-ice"
                      : "border-ink/10"
                  }`}
                >
                  <input
                    type="radio"
                    name="intention"
                    value={intention}
                    checked={form.intention === intention}
                    onChange={() => update("intention", intention)}
                    className="mt-1"
                  />
                  <span>
                    <span className="block font-medium text-ink">
                      {intentionLabels[intention]}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {step === 2 ? (
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-ink">
              Business requirements
            </legend>

            <Field
              label="Destination region *"
              error={fieldErrors.destinationRegion?.[0]}
            >
              <input
                className="field"
                value={form.destinationRegion}
                onChange={(e) => update("destinationRegion", e.target.value)}
                placeholder="e.g. Southeast U.S., Atlanta metro"
                required
              />
            </Field>

            <Field
              label="Brief requirements *"
              error={fieldErrors.requirements?.[0]}
            >
              <textarea
                className="field min-h-28"
                value={form.requirements}
                onChange={(e) => update("requirements", e.target.value)}
                placeholder="What are you hoping to evaluate or discuss?"
                required
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Estimated volume" error={fieldErrors.volumeAmount?.[0]}>
                <input
                  className="field"
                  value={form.volumeAmount ?? ""}
                  onChange={(e) => update("volumeAmount", e.target.value)}
                  placeholder="Optional"
                />
              </Field>
              <Field label="Unit" error={fieldErrors.volumeUnit?.[0]}>
                <select
                  className="field"
                  value={form.volumeUnit ?? "not-determined"}
                  onChange={(e) =>
                    update(
                      "volumeUnit",
                      e.target.value as EnquiryInput["volumeUnit"],
                    )
                  }
                >
                  {volumeUnits.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Frequency" error={fieldErrors.volumeFrequency?.[0]}>
                <select
                  className="field"
                  value={form.volumeFrequency ?? "not-determined"}
                  onChange={(e) =>
                    update(
                      "volumeFrequency",
                      e.target.value as EnquiryInput["volumeFrequency"],
                    )
                  }
                >
                  {volumeFrequencies.map((freq) => (
                    <option key={freq} value={freq}>
                      {freq}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <p className="text-xs text-ink/55">
              Choose “not-determined” if volume is still exploratory. Volume
              inputs are not quotes, freight prices, or availability estimates.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Preferred format">
                <input
                  className="field"
                  value={form.preferredFormat ?? ""}
                  onChange={(e) => update("preferredFormat", e.target.value)}
                  placeholder="Optional"
                />
              </Field>
              <Field label="Buyer role">
                <input
                  className="field"
                  value={form.buyerRole ?? ""}
                  onChange={(e) => update("buyerRole", e.target.value)}
                  placeholder="Optional"
                />
              </Field>
            </div>

            <Field label="Desired start date">
              <input
                className="field"
                type="date"
                value={form.desiredStartDate ?? ""}
                onChange={(e) => update("desiredStartDate", e.target.value)}
              />
            </Field>
          </fieldset>
        ) : null}

        {step === 3 ? (
          <fieldset className="space-y-4">
            <legend className="text-lg font-semibold text-ink">
              Contact & review
            </legend>

            <div className="rounded-[var(--radius-control)] border border-ink/10 bg-ice p-4 text-sm text-ink/80">
              <p>
                <strong>Intention:</strong> {intentionLabels[form.intention]}
              </p>
              <p className="mt-1">
                <strong>Region:</strong> {form.destinationRegion || "—"}
              </p>
              <p className="mt-1">
                <strong>Requirements:</strong> {form.requirements || "—"}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Company *" error={fieldErrors.company?.[0]}>
                <input
                  className="field"
                  value={form.company}
                  onChange={(e) => update("company", e.target.value)}
                  required
                />
              </Field>
              <Field label="Contact name *" error={fieldErrors.contactName?.[0]}>
                <input
                  className="field"
                  value={form.contactName}
                  onChange={(e) => update("contactName", e.target.value)}
                  required
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Business email *" error={fieldErrors.email?.[0]}>
                <input
                  className="field"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  required
                />
              </Field>
              <Field label="Phone">
                <input
                  className="field"
                  type="tel"
                  value={form.phone ?? ""}
                  onChange={(e) => update("phone", e.target.value)}
                />
              </Field>
            </div>

            <label className="flex items-start gap-3 text-sm text-ink/80">
              <input
                type="checkbox"
                className="mt-1"
                checked={form.marketingConsent}
                onChange={(e) => update("marketingConsent", e.target.checked)}
              />
              <span>
                Optional: I consent to occasional marketing updates. This is
                separate from handling this enquiry.
              </span>
            </label>

            <p className="text-xs leading-relaxed text-ink/55">
              Submitting this form is not a confirmed order, supply guarantee,
              binding quote, distribution appointment, or credit approval.
            </p>
          </fieldset>
        ) : null}

        {statusMessage ? (
          <div
            role="status"
            className={`rounded-[var(--radius-control)] border px-4 py-3 text-sm ${
              statusTone === "ok"
                ? "border-mineral/40 bg-ice text-ink"
                : "border-danger/40 bg-white text-danger"
            }`}
          >
            <p>{statusMessage}</p>
            {statusTone === "error" ? (
              <p className="mt-2">
                You can also call{" "}
                <a className="underline" href={site.phone.href}>
                  {site.phone.display}
                </a>
                .
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-3">
          {step > 1 ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setStep((step - 1) as Step)}
              disabled={pending}
            >
              Back
            </Button>
          ) : null}
          {step < 3 ? (
            <Button type="button" onClick={goNext}>
              Continue
            </Button>
          ) : (
            <Button type="submit" disabled={pending}>
              {pending ? "Sending…" : "Submit enquiry"}
            </Button>
          )}
        </div>
      </form>

    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2 text-sm">
      <span className="font-medium text-ink">{label}</span>
      {children}
      {error ? <span className="block text-xs text-danger">{error}</span> : null}
    </label>
  );
}
