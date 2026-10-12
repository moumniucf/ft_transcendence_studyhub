"use server";

import * as z from "zod";
import { LoginState, LoginFormSchema } from "@/lib/definitions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(_state: LoginState, formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const validatedFields = LoginFormSchema.safeParse({ email, password });

  if (!validatedFields.success)
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      values: { email },
      message: "",
    };

  try {
    const response = await fetch("http://localhost:4000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!response.ok)
      return {
        errors: {},
        values: { email },
        message: "Invalid email or password",
      };

    const data = await response.json();

    const cookieStore = await cookies()

    cookieStore.set("token", data.accessToken, {
      httpOnly: true,
      path: "/"
    })

  } catch (e) {
    return {
      errors: {},
      values: { email },
      message: "Something went wrong. Please try later.",
    };
  }

  redirect("/profile")
}
