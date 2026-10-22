import { DataUser } from "./search/page";
import { FriendCard } from "./FriendCard";
import { API, getUserID } from "../api";
import { redirect } from "next/navigation";
import { Pagination } from "@/components/Pagination";

export type DataFriend = {
	id: string,
	user1: DataUser,
	user2: DataUser
}

export default async function FriendsPage({searchParams}: {searchParams: Promise<{ page?: string }>}) {
	const user = await getUserID();
	if (!user) redirect("/login");

	const { page } = await searchParams;
	const pageNum = Math.max(1, Number(page) || 1);
	const total = await API("number-friends", "GET");
	const data: DataFriend[] = await API(`friends?page=${pageNum}`, "GET");

	if (total && total > (pageNum - 1) * 12 === false) (redirect(`/friends`));

	if (!data.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">You have no friends</div>

	return (
		<div className="relative h-full flex flex-col justify-between items-center">
			<span className="absolute left-2.5 max-md:text-[14px] text-[#687690]">You have {total} friend(s)</span>
			<ul className="mt-10 p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
				{data.map(item => (<FriendCard item={item} userID={user.id} key={item.id} />))}
			</ul>
			<Pagination page={pageNum} total={total}/>
		</div>
	);
}