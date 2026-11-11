import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  cookieStore.delete("token");
  return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_API_URL));//* ! to add at the final of var if a problem occurs
}