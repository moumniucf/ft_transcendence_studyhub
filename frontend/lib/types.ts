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
  REQUEST_EXIST: "request_exist"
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

export type Token = {
  accessToken: string;
};

export type User = {
  id: string;
  fullname: string;
  username: string;
  email: string;
  role: "admin" | "user";
  avatar: string;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
};

export type SearchDto = components["schemas"]["GetUsersResDto"]
export type FriendReqDto = components["schemas"]["FriendReqDto"]
export type FriendsDto = components["schemas"]["FriendsDto"]
export type TotalDto = components["schemas"]["TotalUsersResDto"]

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