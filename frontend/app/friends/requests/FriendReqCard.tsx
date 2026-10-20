'use client'

import Image from "next/image";
import Link from "next/link";
import Profile from "@/public/profile.svg"
import { LuUserRoundCheck, LuUserRoundX } from "react-icons/lu";
import { DataRequest } from "./page";
import { API } from "@/app/api";
import { useRouter } from "next/navigation";

function Receiver({ item }: { item: DataRequest }) {
	const router = useRouter();
	return (
		<li className="w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75">
			<div className="w-9/10 flex-col flex justify-center items-center gap-y-3">
				<Image src={Profile} alt="profile" width={50} preload />
				<Link className="text-center hover:underline" href={`/users/${item.sender.username}`}>
					{item.sender.username.length > 10 ? item.sender.username.substring(0, 10) + "..." : item.sender.username}
				</Link>
			</div>
			<div className="flex justify-center items-center gap-x-3">
				<button
					onClick={async () => {await API(`accept/${item.id}`, "POST"); router.refresh();} }
					className="rounded-[5px] px-2.5 py-1.75 cursor-pointer duration-100 flex justify-center items-center gap-x-2.5 hover:opacity-80 bg-(--specific-color) text-[#fdfdfd]">
					<LuUserRoundCheck fontSize={20} />Accept
				</button>
				<button
					onClick={async () => {await API(`reject/${item.id}`, "DELETE"); router.refresh();} }
					className="rounded-[5px] px-2.5 py-1.75 cursor-pointer duration-100 flex justify-center items-center gap-x-2.5 hover:opacity-80 bg-[#F6F8FE] border-2 border-solid border-[#afbcdb] text-[#687690]">
					<LuUserRoundX fontSize={20} />Reject
				</button>
			</div>
		</li>
	);
}

function Sender({ item }: { item: DataRequest }) {
	return (
		<li className="w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75">
			<div className="w-9/10 flex-col flex justify-center items-center gap-y-3">
				<Image src={Profile} alt="profile" width={50} preload />
				<Link className="text-center hover:underline" href={`/users/${item.receiver.username}`}>
					{item.receiver.username.length > 10 ? item.receiver.username.substring(0, 10) + "..." : item.receiver.username}
				</Link>
			</div>
			<div className="w-8/10 rounded-[5px] px-2.5 py-1.75 cursor-wait flex justify-center items-center gap-x-1.25 bg-[#F6F8FE] border-2 border-solid border-[#afbcdb] text-[#687690]">Pending...</div>
		</li>
	);
}

export function FriendReqCard({ item, userID }: { item: DataRequest, userID: string }) {
	return userID === item.receiver.id ? <Receiver item={item} /> : <Sender item={item} />;
}