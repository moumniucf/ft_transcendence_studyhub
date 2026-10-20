"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_URL = "http://localhost:3001/api/";

export type ApiError = {
  code: string;
  message: string;
  details?: string[];
};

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

  if (!res.ok) {
    const data: ApiError = await res.json();
    if (data.code == "INVALID_TOKEN") redirect("/login");

    throw data;
  }

  return await res.json();
}
