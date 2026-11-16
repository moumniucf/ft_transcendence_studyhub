import { GetAvatarPath } from "@/app/getAvatarPath";
import { Picture } from "@/components/Picture";
import { SearchDto } from "@/lib/types";
import Link from "next/link";

export function UserInfo({ user }: { user: SearchDto }) {
	return (
		<div className="max-md:gap-4 gap-2 flex items-center max-md:w-8/10">
			<Picture size={"size-[70px]"} path={GetAvatarPath(user.avatar)} shadow={false} />
			<div className="flex flex-col items-start gap-1">
				<Link
					title={`${user.fullname}`}
					className="text-center text-[14px] hover:underline"
					href={`/users/${user.fullname}`}
				>
					{user.fullname.length > 10
						? user.fullname.substring(0, 10) + "..."
						: user.fullname}
				</Link>
				<span
					title={`@${user.username}`}
					className="text-gray-500 text-[12px]">
					@
					{user.username.length > 10
						? user.username.substring(0, 10) + "..."
						: user.username}
				</span>
			</div>
		</div>
	)
}