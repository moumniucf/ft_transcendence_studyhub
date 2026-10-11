import Image from "next/image";
import Link from "next/link";
import Profile from "@/public/profile.svg"
import { MdDone } from "react-icons/md";
import { MdClear } from "react-icons/md";
import { DataUser } from "../search/page";

type DataRequest = {
	id: string;
	sender: DataUser;
	receiver: DataUser;
}

async function ReqUsers() {
	const res = await fetch("http://localhost:3001/api/friend-req-no-jwt");
	if (!res.ok) throw new Error("can not fetch data");

	const data: DataRequest[] = await res.json();
	if (!data.length) return <div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">No pending requests</div>

	return (
		<ul className="p-3 w-full grid justify-items-center grid-cols-3 max-md:grid-cols-1 max-lg:grid-cols-2 gap-3">
			{data.map(item => (
				<li className="w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] shadow-[3px_3px_5px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75" key={item.id}>
					<div className="w-9/10 flex-col flex justify-center items-center gap-y-3">
						<Image src={Profile} alt="profile" width={50} preload />
						<Link className="text-center hover:underline w-full overflow-x-auto" href={`/users/${item.receiver.username}`}>
							{item.receiver.username.length > 10 ? item.receiver.username.substring(0, 10) + "..." : item.receiver.username}
						</Link>
					</div>
					<div className="flex justify-center items-center gap-x-3">
						<span className="rounded-[5px] px-2.5 py-1.75 cursor-pointer duration-100 flex justify-center items-center gap-x-1.25 hover:opacity-80 bg-(--specific-color) text-[#fdfdfd]"><MdDone fontSize={20} />Accept</span>
						<span className="rounded-[5px] px-2.5 py-1.75 cursor-pointer duration-100 flex justify-center items-center gap-x-1.25 hover:opacity-80 bg-[#F6F8FE] border-2 border-solid border-[#afbcdb] text-[#687690]"><MdClear fontSize={20} />Reject</span>
					</div>
				</li>
			))}
		</ul>
	);
}

export default function Requests() {
	return (
		<ReqUsers />
	);
}