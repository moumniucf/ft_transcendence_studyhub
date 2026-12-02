
import { UserInfoSearch } from '@/lib/types';
import { Picture } from '../Picture';
import './RoomChat.css';
import { GetAvatarPath } from '@/lib/getAvatarPath';
import { ChevronLeft, ChevronsLeft } from "lucide-react";


export function HeaderChatWindow({friend, handleBack}: {friend?: UserInfoSearch, handleBack?: () => void })
{

	if (!friend)
		return null;

	return (
		
		<div className='flex flex-col shrink-0 px-2'>
			<div className='flex items-center gap-2 h-16
			px-3 bg-blue-600 rounded-4xl'>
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
		</div>
	);
}