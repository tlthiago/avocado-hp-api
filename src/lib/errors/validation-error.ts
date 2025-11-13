import type { ZodError } from "zod";
import { AppError } from "./app-error";

type ValidationErrorField = {
  field: string;
  message: string;
  code: string;
};

export class ValidationError extends AppError {
  constructor(
    message = "Request validation failed",
    details?: Record<string, unknown>
  ) {
    super(message, "VALIDATION_ERROR", 400, true, details);
  }

  static fromZodError(zodError: ZodError): ValidationError {
    const fields: ValidationErrorField[] = zodError.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
      code: issue.code,
    }));

    return new ValidationError("Request validation failed", { fields });
  }
}
