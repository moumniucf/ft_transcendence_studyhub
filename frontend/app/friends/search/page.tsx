import Link from "next/link";
import SearchUser from "./SearchUser";
import Image from "next/image";
import Profile from "@/public/profile.svg"
import { AiOutlineUserAdd } from "react-icons/ai";

export type DataUser = {
	id: string;
	username: string;
	avatar: string
}



async function Users({ query }: { query?: string }) {
	const res = await fetch("http://localhost:3001/api/peoples");
	if (!res.ok) throw new Error("can not fetch data");

	const data: DataUser[] = await res.json();
	if (!query) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">Try searching for users</div>

	const results = data.filter((user) => user.username.toLowerCase().includes(query.toLowerCase()));

	if (!results.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">There are no users whose names contain '{query}'</div>

	return (
		<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
			{results.map(item => (
				<li className="w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] shadow-[3px_3px_5px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75" key={item.id}>
					<div className="w-9/10 gap-y-3 flex flex-col justify-center items-center">
						<Image src={Profile} alt="profile" width={50} preload />
						<Link className="text-center hover:underline w-full overflow-x-auto" href={`/users/${item.username}`}>
							{item.username.length > 10 ? item.username.substring(0, 10) + "..." : item.username}
						</Link>
					</div>
					<span className="w-full bg-(--specific-color) py-2.5 px-3.75 rounded-[7px] text-[#e5ebff] cursor-pointer duration-200 hover:opacity-80 flex justify-center items-center gap-x-1.25"><AiOutlineUserAdd fontSize={20} />add</span>
				</li>
			))}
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