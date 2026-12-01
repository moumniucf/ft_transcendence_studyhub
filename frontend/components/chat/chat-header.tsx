
import { SearchDto } from '@/lib/types';
import { Picture } from '../Picture';
import './RoomChat.css';
import { GetAvatarPath } from '@/lib/getAvatarPath';
import { ChevronLeft, ChevronsLeft } from "lucide-react";


export function HeaderChatWindow({friend, handleBack}: {friend?: SearchDto, handleBack: () => void })
{
	return (
		<div className="flex items-center gap-2 h-16 shrink-0 px-2
			border-b border-gray-300 font-semibold text-gray-900
			bg-blue-600">

			{friend?.username ? (
				<>
					<button className="md:hidden shrink-0 rounded-md" onClick={handleBack}>
						<ChevronsLeft size={24} strokeWidth={2.5} />
					</button>

					<div className="flex items-center gap-3 min-w-0">
						<Picture
							size={"size-[50px]"}
							path={GetAvatarPath(friend.avatar)}
							shadow={false}
						/>

						<span className="font-bold truncate">
							{friend.username}
						</span>
					</div>
				</>
			) : "Room Chat"}
		</div>
	);
}