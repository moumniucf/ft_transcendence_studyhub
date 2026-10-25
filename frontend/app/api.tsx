"use server";

import { ApiError, ErrorCode } from "@/lib/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = "http://localhost:3000/api/";

export type ApiResult<T> = { ok: true; data: T, error: { code: string; message: string; details?: string[] }}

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
