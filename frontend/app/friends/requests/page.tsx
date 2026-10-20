import { getUserID, API } from "@/app/api";
import { DataUser } from "../search/page";
import { FriendReqCard } from "./FriendReqCard";
import { redirect } from "next/navigation";
import { Pagination } from "@/components/Pagination";

export type DataRequest = {
	id: string;
	sender: DataUser;
	receiver: DataUser;
};

export default async function Requests({searchParams}: {searchParams: Promise<{ page?: string }>}) {
	const user = await getUserID();
	if (!user) redirect("/login");

	const { page } = await searchParams;
	const pageNum = Math.max(1, Number(page) || 1);
	const total = await API("number-friend-req", "GET");
	const data: DataRequest[] = await API(`friend-req?page=${pageNum}`, "GET");

	if (total && total > (pageNum - 1) * 12 === false) (redirect(`/friends/requests`));

	if (!data.length) return (<div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">No pending requests</div>);

	return (
		<div className="h-full flex flex-col justify-between items-center">
			<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
				{data.map((item) => (
					<FriendReqCard item={item} userID={user.id} key={item.id} />
				))}
			</ul>
			<Pagination page={pageNum} total={total}/>
		</div>
	);
}
