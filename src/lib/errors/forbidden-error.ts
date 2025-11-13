import { AppError } from "./app-error";

export class ForbiddenError extends AppError {
  constructor(message = "Access forbidden", details?: Record<string, unknown>) {
    super(message, "FORBIDDEN", 403, true, details);
  }
}
