'use client';

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { IoSearch } from "react-icons/io5";


export default function SearchUser() {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();

	const handleSearch = useDebouncedCallback((e) => {
		const params = new URLSearchParams(searchParams);
		if (e) params.set('username', e);
		else params.delete('username');

		replace(`${pathname}?${params.toString()}`);
	}, 400)


	return (
		<div className="relative w-full">
			<IoSearch className="absolute left-2.5 top-5/10 translate-y-[-50%] " fontSize={25} color="#afbcdb"/>
			<input
				className="w-full text-[16px] py-2.5 px-10 rounded-[7px] border-solid border border-[#afbcdb] outline-none bg-[#fdfdfd] placeholder:text-[#8d9ab3]"
				maxLength={25}
				placeholder="Search by username"
				onChange={(e) => { handleSearch(e.target.value); }}
				defaultValue={searchParams.get('username')?.toString()}
			/>
		</div>
	);
}