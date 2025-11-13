import { AppError } from "./app-error";

export class ConflictError extends AppError {
  constructor(
    message = "Resource conflict",
    details?: Record<string, unknown>
  ) {
    super(message, "CONFLICT", 409, true, details);
  }
}
