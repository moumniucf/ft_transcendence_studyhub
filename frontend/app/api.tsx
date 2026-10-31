"use server";

import { ErrorCode } from "@/lib/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
//import jwt, { JwtPayload } from "jsonwebtoken"

//export async function getUserID() {
//  const token = (await cookies()).get("token")?.value;

//  if (!token) return null;

//  return jwt.verify(token, process.env.JWT_SECRET!, { algorithms: ["HS256"] }) as JwtPayload;
//}

const API_URL = "http://localhost:3001/api/";

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: { code: string; message: string; details?: string[] } };

export async function API<T>(path: string, method: string = "GET", body?: unknown): Promise<ApiResult<T>> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch(API_URL + path, {
    method,
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(body !== undefined && { "Content-Type": "application/json" }),
    },
    ...(body !== undefined && { body: JSON.stringify(body) }),
    cache: "no-cache",
  });

  const data = await res.json();

  if (!res.ok) {
    if (data.code == ErrorCode.INVALID_TOKEN || data.code == ErrorCode.ACCOUNT_BLOCKED) redirect("/logout");

    return { ok: false, error: { code: data.code, message: data.message, details: data.details } };
  }

  return { ok: true, data };
}