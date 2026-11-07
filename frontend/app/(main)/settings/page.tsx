'use client'

import { useContext } from "react";
import { CurrentUserContext } from "@/lib/auth-provider";
import { useRouter } from "next/navigation";
import { Avatar } from "./Avatar";
import { Info } from "./Info";
import { Password } from "./Password";
import { DeleteAccount } from "./DeleteAccount";

export default function Settings() {
  const user = useContext(CurrentUserContext);

  if (!user) throw new Error("Oops! Something went wrong")

  const router = useRouter();
  return (
    <section className="w-200 max-lg:w-150 max-md:w-85 h-full m-auto px-2 py-7 flex flex-col items-start gap-y-7.5">
      <div className="flex flex-col gap-1.5 w-full">
        <h1 className="max-md:text-3xl text-4xl font-semibold">Settings</h1>
        <p className="text-[#687690]">Manage your account preferences</p>
      </div>
      <div className="md:w-[75%] w-full flex flex-col justify-center items-start gap-y-5 pb-10">
        <Avatar user={user} router={router} />
        <Info user={user} router={router} />
        <Password hasPassword={user.hasPassword} router={router} />
        <DeleteAccount router={router} />
      </div>
    </section>
  );
}