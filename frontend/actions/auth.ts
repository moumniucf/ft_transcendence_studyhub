"use server";

import * as z from "zod";
import { LoginState, LoginFormSchema, registerState, RegisterFormSchema } from "@/lib/definitions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API } from "@/app/api";
import { ErrorCode, Token } from "@/lib/types";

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
    const res = await API<Token>("auth/login", "POST", { email, password });

    if (!res.ok) {
      if (
        res.error.code === ErrorCode.INVALID_CREDENTIALS ||
        res.error.code === ErrorCode.LOGIN_BLOCKED ||
        res.error.code === ErrorCode.OAUTH_LOGIN
      )
        return {
          errors: {},
          values: { email },
          message: res.error.message,
        };

      return {
        errors: {},
        values: { email },
        message: "Something went wrong. Please try later.",
      };
    }

    const cookieStore = await cookies();

    cookieStore.set("token", res.data.token, {
      httpOnly: true,
      path: "/",
    });
  } catch (error) {
    return {
      errors: {},
      values: { email },
      message: "Something went wrong. Please try later.",
    };
  }

  redirect("/dashboard");
}

export async function registerAction(_state: registerState, formData: FormData) {
  const fullname = String(formData.get("fullname") ?? "");
  const username = String(formData.get("username") ?? "");
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const validatedFields = RegisterFormSchema.safeParse({ fullname, username, email, password });

  if (!validatedFields.success)
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      values: { fullname, username, email },
      message: "",
    };

  try {
    const res = await API<Token>("auth/register", "POST", { fullname, username, email, password });

    if (!res.ok) {
      if (
        res.error.code === ErrorCode.USERNAME_EXISTS ||
        res.error.code === ErrorCode.EMAIL_EXISTS ||
        res.error.code === ErrorCode.OAUTH_LOGIN
      )
        return {
          errors: {
            username: res.error.code === ErrorCode.USERNAME_EXISTS ? [res.error.message] : undefined,
            email: res.error.code === ErrorCode.EMAIL_EXISTS ? [res.error.message] : undefined,
          },
          values: { fullname, username, email },
          message: res.error.code === ErrorCode.OAUTH_LOGIN ? [res.error.message] : "",
        };

      return {
        errors: {},
        values: { fullname, username, email },
        message: "Something went wrong. Please try later.",
      };
    }

    const cookieStore = await cookies();

    cookieStore.set("token", res.data.token, {
      httpOnly: true,
      path: "/",
    });
  } catch (error) {
    return {
      errors: {},
      values: { fullname, username, email },
      message: "Something went wrong. Please try later.",
    };
  }

  redirect("/dashboard");
}
