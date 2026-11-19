import { CurrentUserProvider } from "@/lib/auth-provider";
import { ErrorCode, User } from "@/lib/types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import DashboardLayout from "@/components/dashboard-layout";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import { API } from "@/lib/getAPI";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection();

  let res;

  try {
    res = await API<User>("users/me", "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout")

    return <ErrorPage />
  }

  return (
      <CurrentUserProvider user={res.data}>
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </CurrentUserProvider>
  );
}
