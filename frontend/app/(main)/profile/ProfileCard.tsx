'use client'

import { Picture } from "@/components/Picture";
import { CurrentUserContext } from "@/lib/auth-provider";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import Link from "next/link";
import { useContext } from "react";
import { CiCalendar } from "react-icons/ci";
import { HiOutlineMail } from "react-icons/hi";
import { LuPen } from "react-icons/lu";

export function ProfileCard() {
  const user = useContext(CurrentUserContext);

	return (
		<div
			className="
        pt-22 pb-4 px-8 max-md:px-4 rounded-xl border border-gray-200 bg-white
        relative before:absolute before:rounded-t-xl
        before:left-0 before:top-0 before:h-36 before:w-full
        before:bg-linear-to-bl before:from-indigo-600 before:to-indigo-400
        "
		>
			<div className="flex max-md:justify-center justify-between items-end w-full">
				<Picture size={"size-30"} path={GetAvatarPath(user?.avatar ?? "")} shadow={false}></Picture>
				<Link
					href="/settings"
					className="max-md:absolute max-md:top-4 max-md:right-4 max-md:bg-white max-md:text-indigo-600 max-md:hover:text-white flex items-center gap-2.5 px-5 py-3 rounded-md text-sm text-white bg-indigo-500 hover:bg-indigo-600 border-2 border-white"
				>
					<LuPen />
					Edit
				</Link>
			</div>
			<div className="mt-10 flex flex-col max-md:items-center gap-4">
				<div className="flex flex-col gap-1.5 max-md:items-center">
					<h2 className="text-xl font-bold text-gray-900">{user?.fullname}</h2>
					<p className="text-sm text-gray-500">@{user?.username}</p>
				</div>
				<p className="text-sm border-y p-2.5 border-y-gray-200 w-full max-md:text-center text-gray-700 leading-relaxed wrap-anywhere">{user?.bio}</p>
				<div className="flex flex-col max-md:items-center sm:flex-row gap-4 text-gray-500">
					<span className="flex items-center gap-1">
						<HiOutlineMail />
						{user?.email}
					</span>
					<span className="flex items-center gap-1">
						<CiCalendar />
						Joined{" "}
						{user?.createdAt &&
							new Date(user.createdAt).toLocaleDateString("en-Us", {
								month: "long",
								year: "numeric",
								timeZone: "UTC",
							})}
					</span>
				</div>
			</div>
		</div>
	);
}