import { GetAvatarPath } from "@/lib/getAvatarPath";
import { Picture } from "@/components/Picture";
import { SearchDto } from "@/lib/types";
import Link from "next/link";

type UserInfoData = {
	avatar: string,
	fullname: string,
	username: string,
}

export function UserInfo({ user }: { user: UserInfoData }) {
	return (
		<div className="max-md:gap-4 gap-2 flex items-center max-md:w-full">
			<Picture size={"size-[70px]"} path={GetAvatarPath(user.avatar)} shadow={false} />
			<div className="flex flex-col items-start gap-1">
				<Link
					title={`${user.fullname}`}
					className="text-[14px] w-25 truncate hover:underline"
					href={`/profile/${user.username}`}
				>
					{user.fullname}
				</Link>
				<span
					title={`@${user.username}`}
					className="text-gray-500 text-[12px] w-25 truncate">
					@{user.username}
				</span>
			</div>
		</div>
	)
}