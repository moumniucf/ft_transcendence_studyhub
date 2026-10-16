import { API } from "@/app/api";
import { AddFriendCard, Pagination, SearchUser } from "./AddFriends";

export type DataUser = {
	id: string;
	username: string;
	avatar: string
}

async function Users({ query, page }: { query?: string, page: number }) {
	if (!query) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">Try searching for users</div>

	const data: DataUser[] = await API(`users?q=${query}&page=${page}`, "GET");

	if (!data.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">There are no users whose names contain '{query}'</div>

	return (
		<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
			{data.map(item => (<AddFriendCard item={item} key={item.id} />))}
		</ul>
	);
}

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string, page?: string }> }) {
	let { q, page } = await searchParams;
	const pageNum = Math.max(1, Number(page) || 1);

	//! must check pageNum is NaN

	return (
		<>
			<SearchUser />
			<Users query={q} page={pageNum}/>
			<Pagination page={pageNum}/>
		</>
	);
}