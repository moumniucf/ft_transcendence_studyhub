'use server'

import * as z from "zod"; 
import { FormState, SigninFormSchema } from "../lib/definitions"

export async function login(state: FormState, formData: FormData) {
  const validatedFields = SigninFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password")
  })

  if (!validatedFields.success)
    return { errors: z.flattenError(validatedFields.error).fieldErrors }
} 