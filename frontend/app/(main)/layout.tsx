import { CurrentUserProvider } from "@/lib/auth-provider";
import { ErrorCode, User } from "@/lib/types";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import DashboardLayout from "@/components/dashboard-layout";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import { API } from "@/lib/getAPI";
import { FriendsProvider } from "./chat/providers/friends-provider";
import SocketProvider from "./chat/providers/socket-provider";
import { NotificationProvider } from "./chat/providers/NotificationProvider";
import { FriendReqProvider } from "@/providers/friendReq-provider";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await connection();

  let res;

  try {
    res = await API<User>("users/me", "GET");
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />;
  }

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

    return <ErrorPage />;
  }

  type FileStats = {
    totalSize: number;
  };
  let totalSize: number | null = null;
  try {
    const stats = await API<FileStats>("files/stats", 'GET');
    if (stats.ok)
      totalSize = stats.data.totalSize;
  } catch (error) {
    if (isRedirectError(error))
      throw error;
  }

  return (
    <CurrentUserProvider user={res.data}>
      <SocketProvider>
        <FriendsProvider>
          <NotificationProvider>
            <FriendReqProvider initialValue={res.data.hasNotification}>
              <DashboardLayout totalSize={totalSize}>
                {children}
              </DashboardLayout>
            </FriendReqProvider>
          </NotificationProvider>
        </FriendsProvider>
      </SocketProvider>
    </CurrentUserProvider>
  );
}
