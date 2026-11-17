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
  REQUEST_EXIST: "request_exist",
  LOGIN_BLOCKED: "login_blocked",
  OAUTH_LOGIN: "oauth_login"
} as const;

export type ErrorCode = typeof ErrorCode[keyof typeof ErrorCode];

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: ErrorCode,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type SearchDto = components["schemas"]["GetUsersResDto"]
export type FriendReqDto = components["schemas"]["FriendReqDto"]
export type FriendsDto = components["schemas"]["FriendsDto"]
export type TotalDto = components["schemas"]["TotalUsersResDto"]

export type Token = components["schemas"]["AuthResDto"];
export type User = components["schemas"]["UserResDto"];
export type Message = components["schemas"]["MessageResDto"];
//export type Search = {
//  data: {
//    id: string,
//    username: string,
//    fullname: string,
//    avatar: string
//  },
//  total: number
//}

//export type FriendReq = {
//  data: {
//    id: string,
//    sender: Search;
//    receiver: Search;
//  },
//  total: number
//}

//export type Friends = {
//  data: {
//    id: string,
//    user1: Search;
//    user2: Search;
//  },
//  total: number
//}

//export type Total = {
//  total: number
//}

