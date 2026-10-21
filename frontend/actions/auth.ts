"use server";

import * as z from "zod";
import { LoginState, LoginFormSchema, registerState, RegisterFormSchema } from "@/lib/definitions";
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
    const response = await fetch("http://localhost:3001/api/auth/login", {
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

    const cookieStore = await cookies();

    cookieStore.set("token", data.accessToken, {
      httpOnly: true,
      path: "/",
    });
  } catch (e) {
    return {
      errors: {},
      values: { email },
      message: "Something went wrong. Please try later.",
    };
  }

  redirect("/dashboard");
}

export async function registerAction(_state: registerState, formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const validatedFields = RegisterFormSchema.safeParse({ username, email, password });

  if (!validatedFields.success)
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      values: { username, email },
      message: "",
    };
  console.log("sdsd")
  try {
    const response = await fetch("http://localhost:3001/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
      cache: "no-store",
    });

    const data = await response.json();

    console.log("1")

    if (!response.ok)
    console.log(response)
      return {
        errors: {
          username: data.message === "Username already exists" ? [data.message] : undefined,
          email: data.message === "Email already exists" ? [data.message] : undefined,
          password: undefined
        },
        values: { username, email },
      };

    console.log("3")

    const cookieStore = await cookies();

    console.log("2")

    cookieStore.set("token", data.accessToken, {
      httpOnly: true,
      path: "/",
    });
  } catch (e) {
    return {
      errors: {},
      values: { username, email },
      message: "Something went wrong. Please try later.",
    };
  }

  redirect("/dashboard");
}
