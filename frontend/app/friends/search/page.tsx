import Link from "next/link";
import styles from "../friends.module.css";
import SearchUser from "./SearchUser";
import Image from "next/image";
import Profile from "@/public/profile.svg"

type Data = {
	id: string;
	username: string;
	avatar: string
}

async function Users({ query }: { query?: string }) {
	const res = await fetch("http://localhost:3001/api/peoples");
	if (!res.ok) throw new Error("can not fetch data");

	const data: Data[] = await res.json();
	if (!query) return <div className={styles.noUsers}>Try searching for users</div>

	const results = data.filter((user) => user.username.toLowerCase().includes(query.toLowerCase()));

	if (!results.length) return <div className={styles.noUsers}>There are no users whose names contain '{query}'</div>

	return (
		<ul className={styles.peoples}>
			{results.map(item => (
				<li className={styles.user} key={item.id}>
					<div>
						<Image src={Profile} alt="profile" width={50} />
						<Link className={styles.username} href={`/users/${item.username}`}>{item.username}</Link>
					</div>
					<span className={styles.btnAddFriend}>add</span>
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