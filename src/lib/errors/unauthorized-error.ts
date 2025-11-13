import { AppError } from "./app-error";

export class UnauthorizedError extends AppError {
  constructor(
    message = "Authentication required",
    details?: Record<string, unknown>
  ) {
    super(message, "UNAUTHORIZED", 401, true, details);
  }
}
