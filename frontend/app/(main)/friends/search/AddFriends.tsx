"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineUserAdd } from "react-icons/ai";
import { RiUserForbidLine } from "react-icons/ri";
import { ErrorCode, SearchDto } from "@/lib/types";
import { ErrorToaster, InfoToaster } from "@/components/Toasts";
import { API } from "@/app/api";
import { GetAvatarPath } from "@/app/getAvatarPath";
import { Picture } from "@/components/Picture";

async function sendFriend(id: string, method: string) {
  const res = await API(`send-req/${id}`, method);

  if (!res.ok) {
    if (res.error.code === ErrorCode.REQUEST_EXIST) InfoToaster(res.error.message)
    else if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
    else throw new Error("Oops! Something went wrong");
  }
}

export function AddFriendCard({ item }: { item: SearchDto }) {
  return (
    <li className={`bg-white max-md:flex-col max-md:gap-5 max-md:w-9/10 w-full border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3`}>
      <div className="max-md:gap-4 gap-2 flex items-center ">
        <Picture size={"size-[70px]"} path={GetAvatarPath(item.avatar)} shadow={false} />
        <div className="flex flex-col gap-1">
          <Link
            title={`${item.fullname}`}
            className="text-center text-[14px] hover:underline"
            href={`/users/${item.fullname}`}
          >
            {item.fullname.length > 10
              ? item.fullname.substring(0, 10) + "..."
              : item.fullname}
          </Link>
          <span
            title={`@${item.username}`}
            className="text-gray-500 text-[12px]">
            @
            {item.username.length > 10
              ? item.username.substring(0, 10) + "..."
              : item.username}
          </span>
        </div>
      </div>
      {
        item.isBlocked ?
          (<button
            title="You can't send friend request"
            className="max-md:w-8/10 bg-red-500 py-3 px-5 rounded-md text-white flex justify-center items-center gap-x-1.25">
            <RiUserForbidLine fontSize={20} />
            Blocked
          </button>):
          (<button
            onClick={() => sendFriend(item.id, "POST")}
            className="max-md:w-8/10 bg-(--specific-color) py-3 px-5 rounded-md text-white cursor-pointer duration-200 hover:scale-95 hover:opacity-80 flex justify-center items-center gap-x-1.25"
          >
            <AiOutlineUserAdd fontSize={20} />
            add
          </button>)
      }
    </li>
  );
}

export function SearchUser() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((value) => {
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    if (value) {
      params.set("q", value);
      params.set("page", "1");
    } else params.delete("q");

    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <div className="relative w-full">
      <IoSearch
        className="absolute left-2.5 top-5/10 translate-y-[-50%] "
        fontSize={25}
        color="#afbcdb"
      />
      <input
        className="w-full max-md:text-[12px] text-[16px] py-2.5 px-10 rounded-md border-solid border border-[#afbcdb] outline-none bg-white placeholder:text-[#8d9ab3]"
        maxLength={25}
        placeholder="Search by username"
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
        defaultValue={searchParams.get("q")?.toString()}
      />
    </div>
  );
}
