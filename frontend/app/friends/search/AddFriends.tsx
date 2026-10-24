"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
import { DataUser } from "./page";
import Profile from "@/public/profile.svg";
import { AiOutlineUserAdd } from "react-icons/ai";
import { API } from "@/app/api";

async function sendFriend(id: string) {
  const data = await API(`send-req/${id}`, "POST");
}

export function AddFriendCard({ item }: { item: DataUser }) {
  return (
    <li className="w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75">
      <div className="w-9/10 gap-y-3 flex flex-col justify-center items-center">
        <Image src={Profile} alt="profile" width={50} preload />
        <Link
          className="text-center hover:underline"
          href={`/users/${item.username}`}
        >
          {item.username.length > 10
            ? item.username.substring(0, 10) + "..."
            : item.username}
        </Link>
      </div>
      <button
        onClick={() => sendFriend(item.id)}
        className="w-full bg-(--specific-color) py-2.5 px-3.75 rounded-md text-[#e5ebff] cursor-pointer duration-200 hover:scale-95 hover:opacity-80 flex justify-center items-center gap-x-1.25"
      >
        <AiOutlineUserAdd fontSize={20} />
        add
      </button>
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
        className="w-full text-[16px] py-2.5 px-10 rounded-md border-solid border border-[#afbcdb] outline-none bg-[#fdfdfd] placeholder:text-[#8d9ab3]"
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
