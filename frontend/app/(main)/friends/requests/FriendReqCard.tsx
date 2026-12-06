'use client'

import Link from "next/link";
import { LuUserRoundCheck, LuUserRoundX } from "react-icons/lu";
import { useRouter } from "next/navigation";
import { ErrorCode, FriendReqDto, Message, SearchDto } from "@/lib/types";
import { useContext, useState } from "react";
import { CurrentUserContext } from "@/lib/auth-provider";
import { ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { Picture } from "@/components/Picture";
import { UserInfo } from "../UserInfo";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { API } from "@/lib/getAPI";
import { Loading } from "@/components/loading";
import { useEffect } from "react";
import { useFriendReq } from "@/hooks/use-friendReq";

export default function ClearFriendReqNotification() {
    const { setHasNotification } = useFriendReq();

    useEffect(() => {
        setHasNotification(false);
    }, [setHasNotification]);

    return null;
}

async function handleFriendRequest(path: string, method: string) {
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
		return false;
	}
	//const res = await API(path, method);

	//if (!res.ok) {
	//	if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
	//	else throw new Error("Oops! Something went wrong");
	//}
	SuccessToaster(res.data.message);
	return true;
}

//async function acceptFriend(path: string, method: string) {
//	try {
//		const res = await API<Message>(path, method);
//		SuccessToaster(res.message);
//	} catch (error) {
//		if (isRedirectError(error)) throw error;
//		if (error instanceof ApiError) {
//			if (error.code === ErrorCode.NOT_FOUND) ErrorToaster(error.message)
//		}
//		ErrorToaster("Oops! Something went wrong");
//	}
//	//const res = await API(path, method);

//	//if (!res.ok) {
//	//	if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
//	//	else throw new Error("Oops! Something went wrong");
//	//}
//}

//async function rejectFriend(path: string, method: string) {
//	try {
//		const res = await API<Message>(path, method);
//		SuccessToaster(res.message);
//	} catch (error) {
//		if (isRedirectError(error)) throw error;
//		if (error instanceof ApiError) {
//			if (error.code === ErrorCode.NOT_FOUND) ErrorToaster(error.message)
//		}
//		ErrorToaster("Oops! Something went wrong");
//	}
//	//const res = await API(path, method);

//	//if (!res.ok) {
//	//	if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
//	//	else throw new Error("Oops! Something went wrong");
//	//}
//}

function Receiver({ item }: { item: FriendReqDto }) {
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(0);

	const handleAccept = async () => {
		setIsLoading(1);
		try {
			await handleFriendRequest(`accept/${item.id}`, "POST");
			router.refresh();
		} finally {
			setIsLoading(0);
		}
	}

	const handleReject = async () => {
		setIsLoading(2);
		try {
			await handleFriendRequest(`reject/${item.id}`, "DELETE");
			router.refresh();
		} finally {
			setIsLoading(0);
		}
	}


	return (
		<li className="bg-white max-md:flex-col max-md:gap-5 w-full max-md:w-9/10 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3 max-md:px-4">
			<UserInfo user={item.sender} showStatus={false} />
			<div className="flex justify-center items-center gap-x-2 max-md:w-full">
				<button
					disabled={isLoading !== 0}
					title="Accept Friend"
					onClick={handleAccept}
					className="max-md:px-6 rounded-md max-md:flex-1 w-14 h-12 cursor-pointer duration-200 flex justify-center items-center hover:scale-95 bg-(--specific-color) text-[#fdfdfd]">
					{isLoading === 1 ? (
						<Loading justIcon={true} />
					) : (
						<LuUserRoundCheck fontSize={20} />
					)}
				</button>
				<button
					disabled={isLoading !== 0}
					title="Reject Friend"
					onClick={handleReject}
					className="max-md:px-6 rounded-md max-md:flex-1 w-14 h-12 cursor-pointer duration-200 flex justify-center items-center hover:scale-95 bg-[#F6F8FE] border-2 border-[#afbcdb] text-[#687690]">
					{isLoading === 2 ? (
						<Loading justIcon={true} />
					) : (
						<LuUserRoundX fontSize={20} />
					)}
				</button>
			</div>
		</li>
	);
}

function Sender({ item }: { item: FriendReqDto }) {
	return (
		<li className="bg-white max-md:flex-col max-md:gap-5 w-full max-md:w-9/10 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex justify-between items-center p-3 max-md:px-4">
			<UserInfo user={item.receiver} showStatus={false} />
			<div className="max-md:w-full w-33 rounded-md py-2 px-5 cursor-wait flex justify-center items-center gap-x-1.25 bg-[#F6F8FE] border-2 border-solid border-[#afbcdb] text-[#687690]">Pending...</div>
		</li>
	);
}

export function FriendReqCard({ item }: { item: FriendReqDto }) {
	const user = useContext(CurrentUserContext);

	if (!user) throw new Error("Oops! Something went wrong")

	//if (item.sender.isBlocked) {
	//	handleFriendRequest(`reject/${item.id}`, "DELETE");
	//	return null;
	//}
	return user.id === item.receiver.id ? <Receiver item={item} /> : <Sender item={item} />;
}