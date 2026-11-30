export type LogSeverity = "info" | "warn" | "error" | "critical";

interface LogContext {
  requestId?: string;
  route?: string;
  code?: string;
  [key: string]: unknown;
}

const REDACT_KEYS = /password|token|secret|authorization|cookie|email|phone|resume|apiKey/i;

export function redactSensitive(value: unknown): unknown {
  if (typeof value === "string") {
    return value
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]")
      .replace(/(\+?\d[\d\s-]{6,}\d)/g, "[REDACTED_PHONE]");
  }
  if (Array.isArray(value)) {
    return value.map(redactSensitive);
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = REDACT_KEYS.test(k) ? "[REDACTED]" : redactSensitive(v);
    }
    return out;
  }
  return value;
}

export function logEvent(
  severity: LogSeverity,
  message: string,
  context: LogContext = {}
) {
  const payload = {
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV ?? "development",
    severity,
    message: redactSensitive(message),
    context: redactSensitive(context),
  };

  if (severity === "error" || severity === "critical") {
    console.error(JSON.stringify(payload));
  } else if (severity === "warn") {
    console.warn(JSON.stringify(payload));
  } else if (process.env.NODE_ENV !== "production") {
    console.info(JSON.stringify(payload));
  }
}
