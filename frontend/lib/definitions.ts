import * as z from "zod";

export type LoginState =
  | {
      errors?: {
        email?: string[];
        password?: string[];
      };
      values?: {
        email: string;
      };
      message?: string;
    }
  | undefined;

export const LoginFormSchema = z.object({
  email: z.email({ error: "Enter a valid email." }).trim(),
  password: z.string().min(1, { error: "Password is required." }).trim(),
});

export type registerState =
  | {
      errors?: {
        username?: string[];
        email?: string[];
        password?: string[];
      };
      values?: {
        username: string;
        email: string;
      };
      message?: string;
    }
  | undefined;

export const RegisterFormSchema = z.object({
  username: z
    .string()
    .min(3, { error: "must be at least 3 characters long" })
    .max(25, { error: "must be at most 25 characters long" })
    .trim(),
  email: z.email({ error: "Please enter a valid email." }).trim(),
  password: z
    .string()
    .min(6, { error: "must be at least 6 characters long" })
    .max(72, { error: "must be at most 72 characters long" })
    .regex(/[a-zA-Z]/, { error: "must contain at least one letter." })
    .regex(/[0-9]/, { error: "must contain at least one number." })
    .trim(),
});
