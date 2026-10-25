import { components } from "./api";

export const ErrorCode = {
  BAD_REQUEST: "bad_request",
  UNAUTHORIZED: "unauthorized",
  FORBIDDEN: "forbidden",
  NOT_FOUND: "not_found",
  CONFLICT: "conflict",
  INTERNAL_ERROR: "internal_error",
  EMAIL_EXISTS: "email_exists",
  USERNAME_EXISTS: "username_exists",
  INVALID_CREDENTIALS: "invalid_credentials",
  ACCOUNT_BLOCKED: "account_blocked",
  INVALID_TOKEN: "invalid_token",
} as const;

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: string[],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type Token = components["schemas"]["AuthResDto"];
export type User = components["schemas"]["UserResDto"];
export type Message = components["schemas"]["MessageResDto"];
