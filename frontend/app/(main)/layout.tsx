import Aside from "@/components/aside";
import { CurrentUserProvider } from "@/lib/auth-provider";
import { API } from "../api";
import { ApiError, User } from "@/lib/types";

export default async function Layout({ children }: { children: React.ReactNode }) {
  let user: User | undefined;

  try {
    user = await API<User>("users/me", "GET");
  } catch (error) {
    if (error instanceof ApiError) {
      console.log(error.code);
      console.log(error.message);
    } else {
      console.log(error);
    }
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
