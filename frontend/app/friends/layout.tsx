'use client';

import Link from "next/link";
import styles from "./friends.module.css";
import { usePathname } from "next/navigation";
// import clsx from 'clsx';

function Static() {
	const Path = [
		{
			path: "/friends",
			name: "Your Friends"
		},
		{
			path: "/friends/requests",
			name: "Requests"
		},
		{
			path: "/friends/search",
			name: "Find Peoples"
		}
	];
	const currentPathName = usePathname();
	return (
		<>
			<div className={styles.Header}>
				<div>
					<h1>Friends</h1>
					<span>You have 6 friends</span>
				</div>
				<Link href={"/friends/search"} className={styles.AddFriendLink}>add friends</Link>
			</div>
			<div className={styles.List}>
				{Path.map(i => (<Link key={i.name} className={currentPathName === i.path? styles.active: styles.inactive} href={i.path} >{i.name}</Link>))}
				{/* <Link className={pathName === "/friends"} href={"/friends"}>Your Friends</Link>
				<Link className={pathName === ""} href={"/friends/requests"}>Requests</Link>
				<Link className={pathName === ""} href={"/friends/search"}>Find peoples</Link> */}
			</div>
		</>
	);
}


export default function RootLayout({ children }: { children: React.ReactNode; }) {
	return (
		<section className={styles.FriendSection}>
			<Static />
			{children}
		</section>
	);
}