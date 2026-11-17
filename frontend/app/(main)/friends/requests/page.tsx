import { API } from "@/app/api";
import { FriendReqCard } from "./FriendReqCard";
import { redirect } from "next/navigation";
import { Pagination } from "@/components/Pagination";
import { ApiError, ErrorCode, FriendReqDto, TotalDto } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";

export default async function Requests({ searchParams }: { searchParams: Promise<{ page?: string }> }) {

	const { page } = await searchParams;
	const pageNum = Math.max(1, Number(page) || 1);
	let res1, res2;
	try {
		res1 = await API<{ data: FriendReqDto[] }>(`friend-req?page=${pageNum}`, "GET");
		res2 = await API<TotalDto>("number-friend-req", "GET");
	} catch (error) {
		if (isRedirectError(error)) throw error;
		if (error instanceof ApiError) {
			if (error.code === ErrorCode.NOT_FOUND) redirect("/logout")
		}
		return <ErrorPage />
	}

	//if (!res1.ok) {
	//	if (res1.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

	//	throw new Error("Oops! Something went wrong")
	//}

	const { data } = res1;

	//if (!res2.ok) {
	//	if (res2.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

	//	throw new Error("Oops! Something went wrong")
	//}

	const { total } = res2;

	if (total && total > (pageNum - 1) * 12 === false) (redirect(`/friends/requests`)); //! redirect throw

	if (!data.length) return (<div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">No pending requests</div>);

	return (
		<div className="h-full w-full flex flex-col justify-between items-center">
			<ul className="py-3 w-full grid justify-items-center grid-cols-2 max-lg:grid-cols-1 gap-x-3 gap-y-5">
				{data.map((item) => (
					<FriendReqCard item={item} key={item.id} />
				))}
			</ul>
			<Pagination page={pageNum} total={total} />
		</div>
	);
}
