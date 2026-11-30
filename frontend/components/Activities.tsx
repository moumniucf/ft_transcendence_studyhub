import { FiUpload } from "react-icons/fi";
import { API } from "@/lib/getAPI";
import { ActivityLogs, ErrorCode } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import { redirect } from "next/navigation";
import { LuActivity, LuUsersRound } from "react-icons/lu";
import { IoAddCircleOutline } from "react-icons/io5";
import { RxEnter } from "react-icons/rx";
import { TbNotes } from "react-icons/tb";
import { isToday, format, isYesterday, differenceInCalendarDays } from "date-fns";
import { NoResult } from "./NoResult";
import { TfiLock } from "react-icons/tfi";

function getActionIcon(action: string) {
	switch (action) {
		case "ACCEPT_FRIEND":
			return <LuUsersRound className="mx-5" size={20} color="#2563EB" />;

		case "CREATE_ROOM":
			return <IoAddCircleOutline className="mx-5" size={20} color="#8B5CF6" />;

		case "JOIN_ROOM":
			return <RxEnter className="mx-5" size={20} color="#0891B2" />;

		case "SHARE_NOTE":
			return <TbNotes className="mx-5" size={20} color="#D97706" />;

		case "UPLOAD_FILE":
			return <FiUpload className="mx-5" size={20} color="#059669" />;
	}
}

function getCreateTime(created: string) {
	const time = new Date(created);
	const now = new Date();

	if (isToday(time))
		return `Today, ${format(time, "p")}`;
	if (isYesterday(time))
		return "Yesterday";
	const daysPassed = differenceInCalendarDays(now, time);
	if (daysPassed > 1 && daysPassed <= 7)
		return `${daysPassed} days ago`;
	return time.toDateString();
}

export async function Activities({ path }: { path: string }) {
	let res;
	try {
		res = await API<{ data: ActivityLogs[] }>(path, "GET")
	}
	catch (error) {
		if (isRedirectError(error)) throw error;
		return <ErrorPage />;
	}

	if (!res.ok) {
		if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout");
		else if (res.status === 403) {
			return (
				<div className="flex flex-col bg-white rounded-xl border border-gray-200">
					<p className=" px-5 py-3.5 border-b text-[16px] font-semibold border-gray-200">Recent Activity</p>
					<NoResult
						Icon={TfiLock}
						title="Activity is private"
						desc="You don't have permission to view this user's recent activity"
					/>
				</div>
			);
		}
		else return <ErrorPage />
	}
	const { data } = res.data;

	return (
		<div className="flex flex-col bg-white rounded-xl border border-gray-200 h-100 overflow-y-scroll">
			<p className="px-5 py-3.5 border-b text-[16px] font-semibold border-gray-100">Recent Activity</p>
			{

				<div className="flex flex-col">
					{
						data.length ?
							data.map(activity => (
								<div key={activity.id} className="flex items-center py-3 border-t border-t-gray-100">
									{getActionIcon(activity.action)}
									<div className="w-full">
										<p
											title={activity.message}
											className="w-9/10 truncate text-[14px] text-gray-800"
										>
											{activity.message}
										</p>
										<p className="mt-1 text-xs text-gray-400">
											{getCreateTime(activity.createdAt)}
										</p>
									</div>
								</div>
							)) :
							<NoResult
								Icon={LuActivity}
								title="No recent activity"
								desc="Your recent activities will appear here as you use StudyHub"
							/>
						//<div className="flex flex-col items-center justify-center w-full p-10 gap-2">
						//	<LuActivity size={30} className="text-gray-400 mb-5" />
						//	<p className="font-medium text-gray-700">
						//		No recent activity
						//	</p>

						//	<p className="text-xs text-gray-500 text-center">
						//		Your recent activities will appear here as you use StudyHub
						//	</p>
						//</div>
					}
				</div>
			}
		</div>
	);
}
