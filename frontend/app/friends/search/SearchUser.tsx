'use client';

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "../friends.module.css"
import { useDebouncedCallback } from "use-debounce";
import Image from "next/image";
import SearchIcon from "@/public/search-icon.svg"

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
		<div className={styles.searchBar}>
			<Image
				src={SearchIcon}
				alt="search icon"
				width={25}
				className={styles.searchIcon}
			/>
			<input
				className={styles.searchInput}
				maxLength={25}
				placeholder="Search by username"
				onChange={(e) => { handleSearch(e.target.value); }}
				defaultValue={searchParams.get('username')?.toString()}
			/>
		</div>
	);
}