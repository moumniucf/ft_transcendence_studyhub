"use client";

import { redirect, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { IoSearch } from "react-icons/io5";
import Link from "next/link";
import { AiOutlineLoading3Quarters, AiOutlineUserAdd } from "react-icons/ai";
import { RiUserForbidLine } from "react-icons/ri";
import { ErrorCode, Message, SearchDto } from "@/lib/types";
import { ErrorToaster, InfoToaster, SuccessToaster } from "@/components/Toasts";
import { API } from "@/lib/getAPI";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import { Picture } from "@/components/Picture";
import { UserInfo } from "../UserInfo";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import { useState } from "react";

async function sendFriend(id: string, method: string) {
	let res;
	try {
		res = await API<Message>(`send-req/${id}`, method);
	} catch (error) {
		if (isRedirectError(error)) throw error;
		ErrorToaster("Oops! Something went wrong");
		return false;
	}
	if (!res.ok) {
		if (res.error.code === ErrorCode.REQUEST_EXIST) InfoToaster(res.error.message)
		else if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
		else ErrorToaster("Oops! Something went wrong");
		return false;
	}
	SuccessToaster(res.data.message);
	return true;
}

export function AddFriendCard({ item }: { item: SearchDto }) {
	const [isLoading, setIsLoading] = useState(false);

	const handleSendFriend = async () => {
		setIsLoading(true);
		try {
			await sendFriend(item.id, "POST");
		} finally {
			setIsLoading(false);
		}
	}
	return (
		<li className={`bg-white max-md:flex-col max-md:gap-5 max-md:w-9/10 w-full border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3 max-md:px-4`}>
			<UserInfo user={item} />
			{
				item.isBlocked ?
					(<button
						title="You can't send friend request"
						className="max-md:w-full bg-red-500 py-3 px-5 rounded-md text-white flex justify-center items-center gap-x-1.25">
						<RiUserForbidLine fontSize={20} />
						Blocked
					</button>) :
					(<button
						disabled={isLoading}
						onClick={handleSendFriend}
						className="max-md:w-full bg-(--specific-color) py-3 w-25 rounded-md text-white cursor-pointer duration-200 hover:scale-95 hover:opacity-80 flex justify-center items-center gap-x-1.25"
					>
						{isLoading ? (
							<>
								<AiOutlineLoading3Quarters className="animate-spin" />
								adding
							</>
						) : (
							<>
								<AiOutlineUserAdd fontSize={20} />
								add
							</>
						)}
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
