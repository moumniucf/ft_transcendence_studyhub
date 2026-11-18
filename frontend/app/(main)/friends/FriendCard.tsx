'use client'

import Link from "next/link";
import { MdClear } from "react-icons/md";
import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmToaster, ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { ErrorCode, FriendsDto, Message } from "@/lib/types";
import { CurrentUserContext } from "@/lib/auth-provider";
//import { GetAvatarPath } from "@/app/getAvatarPath";
import { Picture } from "@/components/Picture";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import { API } from "@/lib/getAPI";

async function deleteFriend(path: string, method: string, { refresh }: { refresh: () => void }) {
	let CTRL = true;
	let res;
	try {
		res = await API<Message>(path, method);
	} catch (error) {
		if (isRedirectError(error)) throw error;
		ErrorToaster("Oops! Something went wrong");
		return false;
	}

	if (!res.ok) {
		if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
		else ErrorToaster("Oops! Something went wrong");
		CTRL = false;
	}
	//if (!res.ok) {
	//	if (res.error.code === ErrorCode.NOT_FOUND) {
	//		ErrorToaster(res.error.message);
	//		CTRL = false;
	//	}
	//	else throw new Error("Oops! Something went wrong");
	//}
	refresh();
	return CTRL;
}

export function FriendCard({ item }: { item: FriendsDto }) {
	const user = useContext(CurrentUserContext);

	if (!user) throw new Error("Oops! Something went wrong")

	const router = useRouter();

	if (item.user1.isBlocked || item.user2.isBlocked) {
		deleteFriend(`delete-friend/${item.id}`, "DELETE", router)
		return null;
	}

	const username = item.user1.id === user.id ? item.user2.username : item.user1.username;
	const fullname = item.user1.id === user.id ? item.user2.fullname : item.user1.fullname;
	const avatar = item.user1.id === user.id ? GetAvatarPath(item.user2.avatar) : GetAvatarPath(item.user1.avatar);
	const [display, setDisplay] = useState("hidden");
	return (
		<li
			onMouseOver={() => setDisplay("block")}
			onMouseLeave={() => setDisplay("hidden")}
			className="bg-white relative max-md:flex-col max-md:gap-5 max-md:w-8/10 w-full border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3">
			<button className={`absolute text-[#687690] top-2 right-2 cursor-pointer hover:text-red-500 duration-300 ${display}`}>
				<MdClear
					onClick={() => {
						ConfirmToaster(
							"Are you sure you want to delete your friend?",
							() => deleteFriend(`delete-friend/${item.id}`, "DELETE", router),
							"Friend Deleted"
						);
					}}
					fontSize={20}
				/>
			</button>
			<div className="max-md:gap-4 gap-2 flex items-center max-md:w-8/10">
				<Picture size={"size-[70px]"} path={avatar} shadow={false} />
				<div className="flex flex-col items-start gap-1">
					<p
						title={`${fullname}`}
						className="text-center text-[14px]"
					>
						{fullname.length > 10
							? fullname.substring(0, 10) + "..."
							: fullname}
					</p>
					<span
						title={`@${username}`}
						className="text-gray-500 text-[12px]">
						@
						{username.length > 10
							? username.substring(0, 10) + "..."
							: username}
					</span>
				</div>
			</div>
			<Link href={`/users/${username}`} className={`${display === "block" ? 'md:translate-y-2.5' : 'md-translate-y-0'} max-md:w-8/10 bg-(--specific-color) py-2 px-3.5 rounded-md text-[#e5ebff] cursor-pointer duration-200 hover:scale-95 hover:opacity-80 flex justify-center items-center gap-x-1.25`}>view profile</Link>
		</li>
	);
}