import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { checkRateLimit, isDuplicateSubmission, sanitizeText } from "@/lib/security";
import { logEvent } from "@/lib/logger";

const EnquirySchema = z.object({
  enquiryType: z.enum([
    "general",
    "candidate_counselling",
    "employer_hiring",
    "overseas_job",
    "overseas_education",
  ]),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z
    .union([z.string().trim().email("Please enter a valid email address.").max(160), z.literal("")])
    .optional(),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, "Please enter a valid phone number."),
  city: z.string().trim().max(80).optional(),
  targetCountry: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters in your message.")
    .max(2000),
  website: z.string().max(0).optional(), // Honeypot must remain empty
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Please confirm your privacy consent before submitting." }),
  }),
});

export async function POST(request: Request) {
  const requestId = crypto.randomUUID();
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const clientIp = forwardedFor.split(",")[0]?.trim() || "local";

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Unsupported request format.", requestId },
      { status: 415 }
    );
  }

  const rate = checkRateLimit(`enquiry:${clientIp}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    logEvent("warn", "Enquiry rate limit exceeded", { requestId, route: "/api/enquiries" });
    return NextResponse.json(
      { error: "Too many attempts. Please wait before trying again.", requestId },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const rawText = await request.text();
    if (rawText.length > 16384) {
      return NextResponse.json({ error: "Request payload is too large.", requestId }, { status: 413 });
    }

    const body = JSON.parse(rawText);
    const parsed = EnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
          requestId,
        },
        { status: 400 }
      );
    }

    const cleanName = sanitizeText(parsed.data.fullName);
    const cleanEmail = parsed.data.email ? sanitizeText(parsed.data.email).toLowerCase() : "";
    const cleanPhone = sanitizeText(parsed.data.phone);
    const cleanMessage = sanitizeText(parsed.data.message);
    const cleanCity = parsed.data.city ? sanitizeText(parsed.data.city) : "Nagpur";

    const fingerprint = `${cleanEmail || cleanPhone}:${parsed.data.enquiryType}:${cleanMessage.slice(0, 60)}`;
    if (isDuplicateSubmission(fingerprint, 60 * 1000)) {
      return NextResponse.json(
        { error: "This enquiry was already submitted. Please wait a moment.", requestId },
        { status: 409 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("enquiries").insert({
        enquiry_type: parsed.data.enquiryType,
        full_name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        city: cleanCity,
        target_country: parsed.data.targetCountry ? sanitizeText(parsed.data.targetCountry) : null,
        message: cleanMessage,
        consent_given: true,
      });

      if (error) {
        logEvent("error", "Database insert failed for enquiry", { requestId, code: error.code });
        return NextResponse.json(
          { error: "Something went wrong. Please try again.", requestId },
          { status: 503 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      persisted: Boolean(supabase),
      requestId,
      message: "Your enquiry has been submitted successfully.",
    });
  } catch {
    logEvent("warn", "Malformed enquiry JSON payload", { requestId, route: "/api/enquiries" });
    return NextResponse.json(
      { error: "Unable to process request. Please check your input and try again.", requestId },
      { status: 400 }
    );
  }
}
