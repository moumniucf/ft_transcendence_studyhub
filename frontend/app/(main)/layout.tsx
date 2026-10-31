import Aside from "@/components/aside";
import { CurrentUserProvider } from "@/lib/auth-provider";
import { API } from "../api";
import { ApiError, ErrorCode, User } from "@/lib/types";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection()

  let user

  console.log("hioiiiiiiiiiiiiiiiiiiiiiiiii");
  const res = await API<User>("users/me", "GET");
  if (!res.ok) {
		//if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

		throw new Error("Oops! Something went wrong")
	}
  user = res.data;
  //try {
  //  user = await API<User>("users/me", "GET");
  //  user = user.data
  //} catch (error) {
  //  if (error instanceof ApiError && error.code === ErrorCode.NOT_FOUND) redirect("/logout");

  //  throw new Error("Oops! Something went wrong");
  //}

  return (
    <div className="flex min-h-dvh w-full text-sm bg-gray-50">
      <Aside />
      <CurrentUserProvider user={user}>
        <div className="flex w-full">{children}</div>
      </CurrentUserProvider>
    </div>
  );
}
