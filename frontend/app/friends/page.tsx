import { DataUser } from "./search/page";
import { FriendCard } from "./FriendCard";
import { API } from "../api";

export type DataFriend = {
	id: string,
	user1: DataUser,
	user2: DataUser
}

async function Friends() {
	const data: DataFriend[] = await API("get-friends", "GET"); //!change path

	if (!data.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">You have no friends</div>

	return (
		<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
			{data.map(item => (<FriendCard item={item} key={item.id} />))}
		</ul>
	);
}


export default function FriendsPage() {
	return (
		<Friends />
	);
}