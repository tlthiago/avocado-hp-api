const REDACTED = "[REDACTED]";

const SENSITIVE_FIELD_PATTERNS = [
  /password/i,
  /passwd/i,
  /secret/i,
  /token/i,
  /api[_-]?key/i,
  /auth/i,
  /credit[_-]?card/i,
  /ssn/i,
  /social[_-]?security/i,
  /private[_-]?key/i,
  /access[_-]?token/i,
  /refresh[_-]?token/i,
  /bearer/i,
  /otp/i,
  /pin/i,
  /verification[_-]?code/i,
];

const SENSITIVE_HEADERS = [
  "authorization",
  "cookie",
  "set-cookie",
  "x-api-key",
  "x-auth-token",
  "x-access-token",
  "x-refresh-token",
];

function isSensitiveField(key: string): boolean {
  return SENSITIVE_FIELD_PATTERNS.some((pattern) => pattern.test(key));
}

export function redactSensitiveFields(data: unknown, maxDepth = 10): unknown {
  if (maxDepth <= 0) {
    return data;
  }

  if (data === null || data === undefined) {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => redactSensitiveFields(item, maxDepth - 1));
  }

  if (typeof data === "object") {
    const redacted: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(data)) {
      if (isSensitiveField(key)) {
        redacted[key] = REDACTED;
      } else if (typeof value === "object" && value !== null) {
        redacted[key] = redactSensitiveFields(value, maxDepth - 1);
      } else {
        redacted[key] = value;
      }
    }

    return redacted;
  }

  return data;
}

export function redactHeaders(
  headers: Record<string, unknown> | Headers
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  const entries =
    headers instanceof Headers
      ? Array.from(headers.entries())
      : Object.entries(headers);

  for (const [key, value] of entries) {
    const lowerKey = key.toLowerCase();

    if (SENSITIVE_HEADERS.includes(lowerKey)) {
      result[key] = REDACTED;
    } else if (isSensitiveField(key)) {
      result[key] = REDACTED;
    } else {
      result[key] = value;
    }
  }

  return result;
}
