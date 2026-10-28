//import { DataUser } from "./search/page";
import { FriendCard } from "./FriendCard";
import { API, getUserID } from "../../api";
import { redirect } from "next/navigation";
import { Pagination } from "@/components/Pagination";
import { ApiError, ErrorCode, FriendsDto, TotalDto } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";

//export type DataFriend = {
//	id: string,
//	user1: DataUser,
//	user2: DataUser
//}

export default async function FriendsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
	const user = await getUserID();
	if (!user) redirect("/login");

	const { page } = await searchParams;
	const pageNum = Math.max(1, Number(page) || 1);
	//let total;
	//let res;
	//try {
	//	total = (await API<TotalDto>("number-friends", "GET")).total;
	//	const { data } = await API<{ data: FriendsDto[] }>(`friends?page=${pageNum}`, "GET");
	//	res = data;
	//} catch (error) {
	//	if (isRedirectError(error)) throw error;

	//	if (error instanceof ApiError && error.code === ErrorCode.NOT_FOUND)
	//		redirect("/logout");

	//	throw new Error("Oops! Something went wrong")
	//}

	const res1 = await API<{ data: FriendsDto[] }>(`friends?page=${pageNum}`, "GET");
	const res2 = await API<TotalDto>("number-friends", "GET");

	if (!res1.ok) {
		if (res1.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

		throw new Error("Oops! Something went wrong")
	}

	const { data } = res1.data;

	if (!res2.ok) {
		if (res2.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

		throw new Error("Oops! Something went wrong")
	}

	const { total } = res2.data;

	if (total && total > (pageNum - 1) * 12 === false) (redirect(`/friends`)); //! redirect throw

	if (!data.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">You have no friends</div>

	return (
		<div className="relative h-full w-full flex flex-col justify-between items-center">
			<span className="absolute left-2.5 max-md:text-[14px] text-[#687690]">You have {total} friend(s)</span>
			<ul className="mt-10 py-3 w-full grid justify-items-center grid-cols-2 max-lg:grid-cols-1 gap-x-3 gap-y-5">
				{data.map(item => (<FriendCard item={item} userID={user.id} key={item.id} />))}
			</ul>
			<Pagination page={pageNum} total={total} />
		</div>
	);
}