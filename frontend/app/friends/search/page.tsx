import { API } from "@/app/api";
import { AddFriendCard, SearchUser } from "./AddFriends";

export type DataUser = {
	id: string;
	username: string;
	avatar: string
}

async function Users({ query }: { query?: string }) {
	const data: DataUser[] = await API("peoples", "GET"); //!change path
	if (!query) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">Try searching for users</div>

	const results = data.filter((user) => user.username.toLowerCase().includes(query.toLowerCase()));

	if (!results.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">There are no users whose names contain '{query}'</div>

	return (
		<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
			{results.map(item => (<AddFriendCard item={item} key={item.id} />))}
		</ul>
	);
}

export default async function Search({ searchParams }: { searchParams: Promise<{ username?: string }> }) {
	const { username } = await searchParams;
	return (
		<>
			<SearchUser />
			<Users query={username} />
		</>
	);
}