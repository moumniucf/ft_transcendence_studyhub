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
  LOGIN_BLOCKED: "login_blocked",
  INVALID_TOKEN: "invalid_token",
  OAUTH_LOGIN: "oauth_login"
} as const;

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: { code: string; message: string; details?: string[] } };

export type Token = components["schemas"]["AuthResDto"];
export type User = components["schemas"]["UserResDto"];
export type Message = components["schemas"]["MessageResDto"];
