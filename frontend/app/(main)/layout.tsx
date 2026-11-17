import { CurrentUserProvider } from "@/lib/auth-provider";
import { API } from "../api";
import { ApiError, ErrorCode, User } from "@/lib/types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import DashboardLayout from "@/components/dashboard-layout";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection();

  let user;

  try {
    user = await API<User>("users/me", "GET");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    if (error instanceof ApiError) {
      // work here
      // error.code
      // error.message
      // error.details
      if (error.code === ErrorCode.NOT_FOUND) redirect("/logout")
    }

    return <ErrorPage />
  }

  return (
      <CurrentUserProvider user={user}>
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </CurrentUserProvider>
  );
}
