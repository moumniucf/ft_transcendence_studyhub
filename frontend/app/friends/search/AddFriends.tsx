'use client';

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { IoSearch } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
import { DataUser } from "./page";
import Profile from "@/public/profile.svg";
import { AiOutlineUserAdd } from "react-icons/ai";
import { API } from "@/app/api";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";


export function Pagination({ page }: { page: number }) {
	const paramSearch = useSearchParams();
	const pathname = usePathname();
	const { push } = useRouter();

	function handlePage(value: number) {
		const params = new URLSearchParams(paramSearch);
		params.set('page', value.toString());
		push(`${pathname}?${params.toString()}`);
	}


	const displayPrev = page > 1 ? "block" : "hidden";
	const displayNext = "block";

	return (
		<div className="flex items-center justify-center gap-10">
			<button onClick={() => handlePage(page - 1)} className={`${displayPrev} hover:bg-[#dfe2ea] text-[#687690] pl-0 cursor-pointer duration-200 rounded-[5px] p-2.5 flex justify-center items-center gap-1 text-[17px]`}><MdKeyboardArrowLeft fontSize={25} />Previous</button>
			<button onClick={() => handlePage(page + 1)} className={`${displayNext} hover:bg-[#dfe2ea] text-[#687690] pr-0 cursor-pointer duration-200 rounded-[5px] p-2.5 flex justify-center items-center gap-1 text-[17px]`}>Next<MdKeyboardArrowRight fontSize={25} /></button>
		</div>
	);
}

export function AddFriendCard({ item }: { item: DataUser }) {
	return (
		<li className="w-75 max-lg:w-70 border-2 border-solid border-[#C1D1FA] rounded-[10px] duration-200 hover:shadow-[6px_6px_6px_#afbcdb] shadow-[6px_6px_3px_#afbcdb] flex flex-col justify-between items-center gap-y-3 p-3.75">
			<div className="w-9/10 gap-y-3 flex flex-col justify-center items-center">
				<Image src={Profile} alt="profile" width={50} preload />
				<Link className="text-center hover:underline" href={`/users/${item.username}`}>
					{item.username.length > 10 ? item.username.substring(0, 10) + "..." : item.username}
				</Link>
			</div>
			<button
				onClick={async () => await API(`send-req/${item.id}`, "POST")}
				className="w-full bg-(--specific-color) py-2.5 px-3.75 rounded-[7px] text-[#e5ebff] cursor-pointer duration-200 hover:opacity-80 flex justify-center items-center gap-x-1.25">
				<AiOutlineUserAdd fontSize={20} />add
			</button>
		</li>
	);
}

export function SearchUser() {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();

	const handleSearch = useDebouncedCallback((value) => {
		const params = new URLSearchParams(searchParams);
		params.delete('page');
		if (value) params.set('q', value);
		else params.delete('q');

		replace(`${pathname}?${params.toString()}`);
	}, 300)


	return (
		<div className="relative w-full">
			<IoSearch className="absolute left-2.5 top-5/10 translate-y-[-50%] " fontSize={25} color="#afbcdb" />
			<input
				className="w-full text-[16px] py-2.5 px-10 rounded-[7px] border-solid border border-[#afbcdb] outline-none bg-[#fdfdfd] placeholder:text-[#8d9ab3]"
				maxLength={25}
				placeholder="Search by username"
				onChange={(e) => { handleSearch(e.target.value); }}
				defaultValue={searchParams.get('q')?.toString()}
			/>
		</div>
	);
}