'use client'

import Image from "next/image";
import Link from "next/link";
import Profile from "@/public/profile.svg"
import { MdClear } from "react-icons/md";
import { useState } from "react";
import { API } from "../api";
import { DataFriend } from "./page";
import { useRouter } from "next/navigation";
import { ConfirmToaster, ErrorToaster } from "@/components/Toasts";

async function deleteFriend(id: string, { refresh }: { refresh: () => void }) {
	await API(`delete-friend/${id}`, "DELETE");
	refresh();
}

export function FriendCard({ item, userID }: { item: DataFriend, userID: string }) {
	const router = useRouter();
	const username = item.user1.id === userID ? item.user2.username : item.user1.username;
	const [display, setDisplay] = useState("hidden");
	return (
		<li onMouseOver={() => setDisplay("block")} onMouseLeave={() => setDisplay("hidden")} className="relative w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75">
			<button className={`absolute text-[#687690] top-3 right-3 cursor-pointer hover:text-red-500 duration-300 ${display}`}>
				<MdClear
					onClick={() => {
						ConfirmToaster("Are you sure you want to delete your friend?", () => deleteFriend(item.id, router));
					}}
					fontSize={20}
				/>
			</button>
			<div className="w-9/10 flex-col flex justify-center items-center gap-y-3">
				<Image src={Profile} alt="profile" width={50} preload />
				<p className="text-center">{username.length > 10 ? username.substring(0, 10) + "..." : username}</p>
			</div>
			<Link href={`/users/${username}`} className="w-8/10 rounded-md px-2.5 py-1.75 cursor-pointer duration-100 flex justify-center items-center gap-x-1.25 hover:scale-95 hover:opacity-80 bg-(--specific-color) text-[#fdfdfd]">view profile</Link>
		</li>
	);
}