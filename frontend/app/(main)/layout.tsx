import Aside from "@/components/aside";
import { CurrentUserProvider } from "@/lib/auth-provider";
import { API } from "../api";
import { ApiError, ErrorCode, User } from "@/lib/types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection();

  let user: User | undefined;

  try {
    user = await API<User>("users/me", "GET");
  } catch (error) {
    // this line is requierd for redirection to work in case of invalid token
    if (isRedirectError(error)) throw error;

    if (error instanceof ApiError && error.code === ErrorCode.NOT_FOUND)
      redirect("/logout");

    throw new Error("Oops! Something went wrong");
  }

  return (
    <div className="flex min-h-dvh w-full text-sm bg-gray-50">
      <Aside />
      <CurrentUserProvider user={user}>
        <div className="flex flex-col flex-1">{children}</div>
      </CurrentUserProvider>
    </div>
  );
}
