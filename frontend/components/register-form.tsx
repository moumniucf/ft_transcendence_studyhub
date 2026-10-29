"use client";

import { useActionState } from "react";
import { registerAction } from "@/actions/auth";
import Field from "./field";
import Button from "./button";

export default function RegisterForm() {
  const [state, action] = useActionState(registerAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3" noValidate>
      <Field
        lable="Full name"
        name="fullname"
        type="text"
        placeholder="full name"
        defaultValue={state?.values?.fullname}
        error={state?.errors?.fullname}
      />
      <Field
        lable="Username"
        name="username"
        type="text"
        placeholder="username"
        defaultValue={state?.values?.username}
        error={state?.errors?.username}
      />
      <Field
        lable="Email adress"
        name="email"
        type="email"
        placeholder="Email adress"
        defaultValue={state?.values?.email}
        error={state?.errors?.email}
      />
      <Field
        lable="Password"
        name="password"
        type="password"
        placeholder="••••••••"
        error={state?.errors?.password}
      />
      {state?.message && <p className="text-sm text-red-500">{state?.message}</p>}
      <Button>Sign up</Button>
    </form>
  );
}
