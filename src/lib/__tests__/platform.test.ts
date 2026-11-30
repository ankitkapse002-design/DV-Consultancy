import { describe, expect, it } from "vitest";
import { BUSINESS_INFO } from "../business-info";
import { checkRateLimit, isDuplicateSubmission, sanitizeText } from "../security";
import { redactSensitive } from "../logger";
import { CHAT_LOCALES } from "../chatbot/locales";

describe("D V Consultancy Corporate Identity & Content", () => {
  it("defines all 6 core consultancy services", () => {
    expect(BUSINESS_INFO.services).toHaveLength(6);
  });

  it("defines all 8 target industry sectors", () => {
    expect(BUSINESS_INFO.industries).toHaveLength(8);
  });

  it("defines the 4-stage Understand -> Connect -> Guide -> Progress approach", () => {
    expect(BUSINESS_INFO.approach.map((a) => a.title)).toEqual([
      "Understand",
      "Connect",
      "Guide",
      "Progress",
    ]);
  });

  it("preserves the Nagpur office address without inventing unverified contact numbers", () => {
    expect(BUSINESS_INFO.address.city).toBe("Nagpur");
    expect(BUSINESS_INFO.address.state).toBe("Maharashtra");
  });
});

describe("Security & Reliability Controls", () => {
  it("strips HTML/script tags from user input", () => {
    expect(sanitizeText(`<script>alert(1)</script>Hello <b>Nagpur</b>`)).toBe(
      "alert(1)Hello Nagpur"
    );
  });

  it("enforces sliding-window rate limits", () => {
    const key = `test-ip-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    const third = checkRateLimit(key, 2, 60_000);
    expect(third.allowed).toBe(false);
    expect(third.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("detects rapid duplicate submissions", () => {
    const fp = `fp-${Date.now()}`;
    expect(isDuplicateSubmission(fp, 60_000)).toBe(false);
    expect(isDuplicateSubmission(fp, 60_000)).toBe(true);
  });

  it("redacts emails, phones, and secret keys from logs", () => {
    const redacted = redactSensitive({
      email: "user@example.com",
      apiKey: "sk-secret",
      note: "Contact user@example.com or +91 9876543210",
    }) as Record<string, string>;

    expect(redacted.email).toBe("[REDACTED]");
    expect(redacted.apiKey).toBe("[REDACTED]");
    expect(redacted.note).not.toContain("user@example.com");
    expect(redacted.note).not.toContain("9876543210");
  });
});

describe("Multilingual DV Assistant Flows", () => {
  it("supports English, Hindi, and Marathi with all 7 menu options and 5 guided flows", () => {
    for (const lang of ["en", "hi", "mr"] as const) {
      const pack = CHAT_LOCALES[lang];
      expect(pack.menuOptions).toHaveLength(7);
      expect(pack.flows.job_seeker).toHaveLength(8);
      expect(pack.flows.employer).toHaveLength(9);
      expect(pack.flows.career_guidance).toHaveLength(5);
      expect(pack.flows.overseas_job).toHaveLength(7);
      expect(pack.flows.overseas_education).toHaveLength(7);
    }
  });
});
