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

export type ApiResult<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: { code: string; message: string; details?: string[] } };

export type SearchDto = components["schemas"]["GetUsersResDto"]
export type FriendReqDto = components["schemas"]["FriendReqDto"]
export type FriendsDto = components["schemas"]["FriendsDto"]
export type TotalDto = components["schemas"]["TotalUsersResDto"]

export type Token = components["schemas"]["AuthResDto"];
export type User = components["schemas"]["UserResDto"];
export type UserItem = components["schemas"]["UserItemResDto"];
export type UsersList = components["schemas"]["UsersListResDto"]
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

