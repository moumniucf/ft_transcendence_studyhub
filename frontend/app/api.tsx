'use server'

import { cookies } from "next/headers";

export async function API(path: string, method: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  const res = await fetch("http://localhost:3001/api/" + path, {
    method,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-cache"
  });

  console.log(res);

  if (!res.ok) throw new Error("can not fetch data");

  return res.json();
}
