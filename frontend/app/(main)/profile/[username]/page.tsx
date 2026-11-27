import { ChatButton } from "@/components/ChatButton";
import ErrorPage from "@/components/error-page";
import { Picture } from "@/components/Picture";
import { SendFriend } from "@/components/SendFriend";
import { API } from "@/lib/getAPI";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import { ErrorCode, UserProfile } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AiOutlineUserAdd } from "react-icons/ai";
import { CiCalendar } from "react-icons/ci";
import { HiOutlineMail } from "react-icons/hi";
import { PiChatBold } from "react-icons/pi";

export default async function PublicProfile({ params }: { params: Promise<{ username: String }> }) {

  const { username } = await params;
  let res;

  try {
    res = await API<UserProfile>(`users/profile/${username}`, "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) redirect("/dashboard")

    return <ErrorPage />
  }

  const user = res.data;

  return (
    <div className="flex flex-col justify-center gap-4 max-w-4xl mx-auto">
      <div
        className="
        pt-22 pb-4 px-8 rounded-xl border border-gray-200 bg-white
        relative before:absolute before:rounded-t-xl
        before:left-0 before:top-0 before:h-36 before:w-full
        before:bg-linear-to-bl before:from-indigo-600 before:to-indigo-400    
        "
      >
        <div className="flex justify-between items-end">
          <Picture size={"size-26"} path={GetAvatarPath(user?.avatar ?? "")} shadow={false}></Picture>
          {user.friendState === "FRIEND" ?
            <ChatButton />
            : user.friendState === "SEND" ?
            <SendFriend id={user.id} />
            : null
          }
        </div>
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-gray-900">{user?.fullname}</h2>
            <p className="text-sm text-gray-500">@{user?.username}</p>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed wrap-anywhere">{user?.bio}</p>
          <div className="flex flex-col sm:flex-row gap-4 text-gray-500">
            <span className="flex items-center gap-1">
              <HiOutlineMail />
              {user?.email}
            </span>
            <span className="flex items-center gap-1">
              <CiCalendar />
              Joined{" "}
              {user?.createdAt &&
                new Date(user.createdAt).toLocaleDateString("en-Us", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
