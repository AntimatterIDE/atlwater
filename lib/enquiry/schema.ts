import { z } from "zod";

export const enquiryIntentions = [
  "sourcing",
  "distribution",
  "retail-hospitality",
  "other",
] as const;

export const volumeUnits = [
  "gallons",
  "liters",
  "bottles",
  "cases",
  "pallets",
  "not-determined",
] as const;

export const volumeFrequencies = [
  "one-time",
  "weekly",
  "monthly",
  "quarterly",
  "annually",
  "not-determined",
] as const;

export const enquirySchema = z
  .object({
    intention: z.enum(enquiryIntentions),
    destinationRegion: z.string().trim().min(2, "Destination region is required"),
    requirements: z
      .string()
      .trim()
      .min(10, "Please share a brief description of your needs"),
    volumeAmount: z.string().trim().optional(),
    volumeUnit: z.enum(volumeUnits).optional(),
    volumeFrequency: z.enum(volumeFrequencies).optional(),
    preferredFormat: z.string().trim().optional(),
    buyerRole: z.string().trim().optional(),
    desiredStartDate: z.string().trim().optional(),
    company: z.string().trim().min(2, "Company is required"),
    contactName: z.string().trim().min(2, "Contact name is required"),
    email: z.string().trim().email("Enter a valid business email"),
    phone: z.string().trim().optional(),
    marketingConsent: z.boolean().default(false),
    website: z.string().optional(), // honeypot
    idempotencyKey: z.string().min(8),
  })
  .superRefine((data, ctx) => {
    const amount = data.volumeAmount?.trim();
    if (amount && amount.length > 0 && data.volumeUnit !== "not-determined") {
      if (!data.volumeUnit) {
        ctx.addIssue({
          code: "custom",
          message: "Select a volume unit",
          path: ["volumeUnit"],
        });
      }
      if (!data.volumeFrequency) {
        ctx.addIssue({
          code: "custom",
          message: "Select a time basis for volume",
          path: ["volumeFrequency"],
        });
      }
    }
  });

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const intentionLabels: Record<(typeof enquiryIntentions)[number], string> =
  {
    sourcing: "Sourcing water",
    distribution: "Distribution interest",
    "retail-hospitality": "Retail or hospitality",
    other: "Other business enquiry",
  };
