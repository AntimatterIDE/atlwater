"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { checkRateLimit } from "@/lib/enquiry/rate-limit";
import {
  enquirySchema,
  intentionLabels,
  type EnquiryInput,
} from "@/lib/enquiry/schema";
import { site } from "@/content/site";

export type EnquiryActionResult =
  | {
      status: "accepted";
      message: string;
    }
  | {
      status: "validation_error";
      message: string;
      fieldErrors?: Record<string, string[]>;
    }
  | {
      status: "not_configured";
      message: string;
    }
  | {
      status: "rate_limited";
      message: string;
    }
  | {
      status: "provider_error";
      message: string;
    };

const recentKeys = new Map<string, number>();

function pruneIdempotency() {
  const cutoff = Date.now() - 10 * 60 * 1000;
  for (const [key, ts] of recentKeys) {
    if (ts < cutoff) recentKeys.delete(key);
  }
}

export async function submitEnquiry(
  raw: EnquiryInput,
): Promise<EnquiryActionResult> {
  const parsed = enquirySchema.safeParse(raw);

  if (!parsed.success) {
    return {
      status: "validation_error",
      message: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
    };
  }

  const data = parsed.data;

  // Honeypot
  if (data.website && data.website.trim().length > 0) {
    return {
      status: "accepted",
      message:
        "Thank you. If this enquiry requires follow-up, our team will respond using the contact details provided.",
    };
  }

  pruneIdempotency();
  if (recentKeys.has(data.idempotencyKey)) {
    return {
      status: "accepted",
      message:
        "This enquiry was already received. It is not an order, supply guarantee, or binding quote.",
    };
  }

  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for") ?? "unknown";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  const limited = checkRateLimit(ip);
  if (!limited.ok) {
    return {
      status: "rate_limited",
      message: `Too many enquiries from this network. Please wait and try again, or call ${site.phone.display}.`,
    };
  }

  const to = process.env.ENQUIRY_TO_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.ENQUIRY_FROM_EMAIL ?? "enquiries@northgeorgianaturalsprings.com";

  if (!to || !apiKey) {
    return {
      status: "not_configured",
      message:
        "Enquiry delivery is not configured in this environment, so your message was not sent. Please call 706-971-3090 or try again once email delivery is configured.",
    };
  }

  const resend = new Resend(apiKey);
  const subject = `[NGNS Enquiry] ${intentionLabels[data.intention]} — ${data.company}`;

  const text = [
    `Intention: ${intentionLabels[data.intention]}`,
    `Company: ${data.company}`,
    `Contact: ${data.contactName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Destination region: ${data.destinationRegion}`,
    `Requirements: ${data.requirements}`,
    `Volume: ${data.volumeAmount || "Not provided"} ${data.volumeUnit || ""} / ${data.volumeFrequency || ""}`,
    `Preferred format: ${data.preferredFormat || "Not provided"}`,
    `Buyer role: ${data.buyerRole || "Not provided"}`,
    `Desired start: ${data.desiredStartDate || "Not provided"}`,
    `Marketing consent: ${data.marketingConsent ? "Yes" : "No"}`,
    "",
    "Note: An enquiry is not an order, supply guarantee, binding quote, distribution appointment, or credit approval.",
  ].join("\n");

  try {
    const result = await resend.emails.send({
      from: `${site.name} <${from}>`,
      to: [to],
      replyTo: data.email,
      subject,
      text,
    });

    if (result.error) {
      return {
        status: "provider_error",
        message: `We could not deliver your enquiry just now. Please call ${site.phone.display} or try again.`,
      };
    }

    recentKeys.set(data.idempotencyKey, Date.now());

    return {
      status: "accepted",
      message:
        "Your enquiry was received. This is not an order, supply guarantee, or binding quote. Our team will follow up using the contact details you provided.",
    };
  } catch {
    return {
      status: "provider_error",
      message: `We could not deliver your enquiry just now. Please call ${site.phone.display} or try again.`,
    };
  }
}
