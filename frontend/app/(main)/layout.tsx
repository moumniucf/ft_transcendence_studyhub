import Aside from "@/components/aside";
import { CurrentUserProvider, User } from "@/lib/auth-provider";
import { API } from "../api";

export default async function Layout({ children }: { children: React.ReactNode }) {

  const data = await API("users/me", "GET");
  
  const user: User = {
    id: data.id,
    username: data.userneme,
    role: data.role
  }

  return (
    <div className="flex min-h-dvh w-full text-sm bg-gray-50">
      <Aside />
      <CurrentUserProvider user={user}>
        <div className="flex flex-col flex-1">
          {children}
        </div>
      </CurrentUserProvider>
    </div>
  );
}