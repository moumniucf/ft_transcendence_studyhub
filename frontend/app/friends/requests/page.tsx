import { API } from "@/app/api";
import { DataUser } from "../search/page";
import { FriendReqCard } from "./FriendReqCard";

export type DataRequest = {
	id: string;
	sender: DataUser;
	receiver: DataUser;
}

async function ReqUsers() {
	const data: DataRequest[] = await API("friend-req-no-jwt", "GET"); //!change path
	if (!data.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">No pending requests</div>

	return (
		<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
			{data.map(item => <FriendReqCard item={item} key={item.id}/>)}
		</ul>
	);
}

export default function Requests() {
	return (
		<ReqUsers />
	);
}