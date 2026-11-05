'use client'

import Image from "next/image";
import Link from "next/link";
import { LuUserRoundCheck, LuUserRoundX } from "react-icons/lu";
import { API } from "@/app/api";
import { useRouter } from "next/navigation";
import { ErrorCode, FriendReqDto } from "@/lib/types";
import { useContext } from "react";
import { CurrentUserContext } from "@/lib/auth-provider";
import { ErrorToaster } from "@/components/Toasts";
import { GetAvatarPath } from "@/app/getAvatarPath";
import { Picture } from "@/components/Picture";

async function acceptFriend(path: string, method: string) {
	const res = await API(path, method);

	if (!res.ok) {
		if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
		else throw new Error("Oops! Something went wrong");
	}
}

async function rejectFriend(path: string, method: string) {
	const res = await API(path, method);

	if (!res.ok) {
		if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
		else throw new Error("Oops! Something went wrong");
	}
}

function Receiver({ item }: { item: FriendReqDto }) {
	const router = useRouter();
	return (
		<li className="bg-white max-md:flex-col max-md:gap-5 w-full max-md:w-9/10 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3">
			<div className="max-md:gap-4 gap-2 flex items-center ">
				<Picture size={"size-[70px]"} path={GetAvatarPath(item.sender.avatar)} shadow={false} />
				<div className="flex flex-col gap-1">
					<Link
						title={`${item.sender.fullname}`}
						className="text-center text-[14px] hover:underline"
						href={`/users/${item.sender.fullname}`}
					>
						{item.sender.fullname.length > 10
							? item.sender.fullname.substring(0, 10) + "..."
							: item.sender.fullname}
					</Link>
					<span
						title={`@${item.sender.username}`}
						className="text-gray-500 text-[12px]">
						@
						{item.sender.username.length > 10
							? item.sender.username.substring(0, 10) + "..."
							: item.sender.username}
					</span>
				</div>
			</div>
			<div className="flex justify-center items-center gap-x-2 max-md:w-8/10">
				<button
					title="Accept Friend"
					onClick={() => { acceptFriend(`accept/${item.id}`, "POST"); router.refresh(); }}
					className="max-md:px-6 rounded-md py-3 px-5 cursor-pointer duration-200 flex justify-center items-center hover:scale-95 bg-(--specific-color) text-[#fdfdfd]">
					<LuUserRoundCheck fontSize={20} />
				</button>
				<button
					title="Reject Friend"
					onClick={() => { rejectFriend(`reject/${item.id}`, "DELETE"); router.refresh(); }}
					className="max-md:px-6 rounded-md py-3 px-5 cursor-pointer duration-200 flex justify-center items-center hover:scale-95 bg-[#F6F8FE] border-2 border-solid border-[#afbcdb] text-[#687690]">
					<LuUserRoundX fontSize={20} />
				</button>
			</div>
		</li>
	);
}

function Sender({ item }: { item: FriendReqDto }) {
	return (
		<li className="bg-white max-md:flex-col max-md:gap-5 w-full max-md:w-9/10 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3">
			<div className="max-md:gap-4 gap-2 flex items-center ">
				<Picture size={"size-[70px]"} path={GetAvatarPath(item.receiver.avatar)} shadow={false} />
				<div className="flex flex-col gap-1">
					<Link
						title={`${item.receiver.fullname}`}
						className="text-center text-[14px] hover:underline"
						href={`/users/${item.receiver.fullname}`}
					>
						{item.receiver.fullname.length > 10
							? item.receiver.fullname.substring(0, 10) + "..."
							: item.receiver.fullname}
					</Link>
					<span
						title={`@${item.receiver.username}`}
						className="text-gray-500 text-[12px]">
						@
						{item.receiver.username.length > 10
							? item.receiver.username.substring(0, 10) + "..."
							: item.receiver.username}
					</span>
				</div>
			</div>
			<div className="max-md:w-8/10 rounded-md py-2 px-5 cursor-wait flex justify-center items-center gap-x-1.25 bg-[#F6F8FE] border-2 border-solid border-[#afbcdb] text-[#687690]">Pending...</div>
		</li>
	);
}

export function FriendReqCard({ item }: { item: FriendReqDto }) {
	const user = useContext(CurrentUserContext);

	if (!user) throw new Error("Oops! Something went wrong")
	
	if (item.sender.isBlocked)
	{
		rejectFriend(`reject/${item.id}`, "DELETE");
		return null;
	}
	return user.id === item.receiver.id ? <Receiver item={item} /> : <Sender item={item} />;
}