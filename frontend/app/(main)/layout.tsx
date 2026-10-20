import Aside from "@/components/aside";
import { CurrentUserProvider, User } from "@/lib/auth-provider";
import { API, ApiError } from "../api";

export default async function Layout({ children }: { children: React.ReactNode }) {
  let user: User;

  try {
    const data = await API<User>("users/m", "GET");

    if (!data) return;

    const user: User = {
      id: data.id,
      username: data.username,
      role: data.role,
    };
  } catch (error) {
    console.log(error);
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
