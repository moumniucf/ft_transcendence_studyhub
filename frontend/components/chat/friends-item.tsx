import type { UserInfoSearch } from "@/lib/types";
import { useState } from "react";
import { formatMessageTime } from "./HelperFunction";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import { Picture } from "../Picture";
import { useNotifications } from "@/hooks/use-notifications";
import { NotificationBubble } from "../notificationBubble";


// function Chat({ onBack }: {onBack: () => void}) {
	
// 	return (
		
// 		<div className="w-full h-full">
// 			<button className="bg-amber-100 rounded-md p-2 hover:bg-amber-300" onClick={ onBack }>{"<-"}</button>
// 			<div className="flex font-extrabold items-center justify-center">Page Chat</div>
// 		</div>
// 	);
// }

export function FriendItem({ friend, lastMessage, onSelect}:
			{ friend :UserInfoSearch, lastMessage: string, onSelect: (searchDto: UserInfoSearch) => void})
{

	const { notifications } = useNotifications();

	const unreadCount = friend.lastMessage?.chatId
		? notifications.get(friend.lastMessage?.chatId)?.unreadCount ?? 0
		: 0;

	

	const handleClick = () => {
		onSelect(friend);
		console.log(`user Click on chatId: ${friend.lastMessage?.chatId}`);
		console.log(`user Click on Friend: ${friend.username}`);
	}

	return (

		<button className="rounded-2xl flex w-full items-center gap-4
			 bg-gray-100 px-4 py-2.5 text-left
			transition-colors hover:bg-gray-300" onClick={handleClick}>
		<span className="relative flex h-12 w-12 shrink-0">

			<Picture size={"size-[50px]"} path={GetAvatarPath(friend.avatar)} shadow={false} />

			<span className={`
				absolute bottom-0 right-0 h-3.5 w-3.5
				rounded-full border-2 border-white
				${friend.status ? "bg-green-500" : "bg-gray-400"}
			`} />

		</span>
			<span className="min-w-0 flex-1 ">
				<span className="mb-1 flex items-center gap-2">
					<span className="font-extrabold truncate">{friend.username}</span>
					<span className="ml-auto text-xs text-gray-500 shrink-0 items-start">
						{formatMessageTime(friend.lastMessage?.createdAt)}
					</span>
				</span>
				<span className="flex items-center gap-2">
			<span className="min-w-0 flex-1 truncate text-sm text-gray-500">
				{lastMessage}
			</span>

				{unreadCount > 0 && (
					<NotificationBubble
						count={unreadCount}
					/>
				)}
			</span>
			</span>
		</button>
	);
}
