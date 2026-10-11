import * as z from "zod";

export const SigninFormSchema = z.object({
  email: z.email({ error: "Enter a valid email." }).trim(),
  password: z.string().min(1, { error: "Password is required." }).trim(),
});

export type SigninState =
  | {
      errors?: {
        email?: string[];
        password?: string[];
      };
      values?: {
        email: string
      }
      message?: string
    }
  | undefined;

//   import * as z from "zod";

// export const SigninFormSchema = z.object({
//   email: z.email({error: "Please enter a valid email."}).trim(),
//   password: z
//     .string()
//     .min(6, {error: "Be at least 8 characters long"})
//     .max(72, {error: "Be at most 72 characters long"})
//     .regex(/[a-zA-Z]/, { error: "Contain at least one letter." })
//     .regex(/[0-9]/, { error: "Contain at least one number." })
//     .regex(/[^a-zA-Z0-9]/, { error: "Contain at least one special character." })
//     .trim()
// })

// export type FormState =
//   | {
//       errors?: {
//         name?: string[]
//         email?: string[]
//         password?: string[]
//       }
//       message?: string
//     }
//   | undefined
