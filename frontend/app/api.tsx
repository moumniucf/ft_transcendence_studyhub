"use server";

import { ApiError, ErrorCode } from "@/lib/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = "http://localhost:3000/api/";

export async function API<T>(path: string, method: string = "GET", body?: unknown): Promise<T> {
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

    throw new ApiError(data.code, data.message, data.details);
  }

  return data;
}
