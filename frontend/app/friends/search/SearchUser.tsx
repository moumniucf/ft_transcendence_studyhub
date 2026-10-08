'use client';

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "../friends.module.css"
import { useDebouncedCallback } from "use-debounce";


export default function SearchUser() {
	const searchParams = useSearchParams();
	const pathname = usePathname();
	const { replace } = useRouter();

	const handleSearch = useDebouncedCallback((e) => {
		console.log(e);
		const params = new URLSearchParams(searchParams);
		if (e) {
			params.set('s', e);
		} else {
			params.delete('s');
		}
		replace(`${pathname}?${params.toString()}`);
	}, 300)

	
	return (
		<input
			type="search"
			className={styles.search}
			maxLength={25}
			placeholder="Search by username"
			onChange={(e) => { handleSearch(e.target.value); }}
		/>
	);
}