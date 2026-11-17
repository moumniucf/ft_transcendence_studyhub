"use server";

import * as z from "zod";
import { LoginState, LoginFormSchema, registerState, RegisterFormSchema } from "@/lib/definitions";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API } from "@/app/api";
import { ApiError, ErrorCode, Token } from "@/lib/types";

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
    const data = await API<Token>("auth/login", "POST", { email, password });

    const cookieStore = await cookies();

    cookieStore.set("token", data.token, {
      httpOnly: true,
      path: "/",
    });
  } catch (error) {
    if (error instanceof ApiError) {
      if (
        error.code === ErrorCode.INVALID_CREDENTIALS ||
        error.code === ErrorCode.LOGIN_BLOCKED ||
        error.code === ErrorCode.OAUTH_LOGIN
      )
        return {
          errors: {},
          values: { email },
          message: error.message,
        };
    }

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
    const data = await API<Token>("auth/register", "POST", { fullname, username, email, password });

    const cookieStore = await cookies();

    cookieStore.set("token", data.token, {
      httpOnly: true,
      path: "/",
    });
  } catch (error) {
    if (error instanceof ApiError) {
      if (
        error.code === ErrorCode.USERNAME_EXISTS ||
        error.code === ErrorCode.EMAIL_EXISTS ||
        error.code === ErrorCode.OAUTH_LOGIN
      )
        return {
          errors: {
            username: error.code === ErrorCode.USERNAME_EXISTS ? [error.message] : undefined,
            email: error.code === ErrorCode.EMAIL_EXISTS ? [error.message] : undefined,
          },
          values: { fullname, username, email },
          message: error.code === ErrorCode.OAUTH_LOGIN ? error.message : "",
        };

      return {
        errors: {},
        values: { fullname, username, email },
        message: "Something went wrong. Please try later.",
      };
    }
  }

  redirect("/dashboard");
}
