import { CurrentUserProvider } from "@/lib/auth-provider";
import { API } from "../api";
import { ErrorCode, User } from "@/lib/types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import DashboardLayout from "@/components/dashboard-layout";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection();

  const res = await API<User>("users/me", "GET");

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout")

    throw new Error("Oops! Something went wrong")
  }

  const user = res.data;

  return (
      <CurrentUserProvider user={user}>
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </CurrentUserProvider>
  );
}
