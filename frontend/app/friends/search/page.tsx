import Link from "next/link";
import styles from "../friends.module.css";
import SearchUser from "./SearchUser";

type Data = {
	id: string;
	username: string;
	avatar: string
}

async function Users() {
	const res = await fetch("http://localhost:3001/api/peoples");
	if (!res.ok)
		throw new Error("can not fetch data");
	const data: Data[] = await res.json();
	if (!data.length) {
		return <div className={styles.noUsers}>There are no users</div>
	}
	return (
		<ul className={styles.peoples}>
			{data.map(item => (
				<li className={styles.user} key={item.id}>
					<Link className={styles.username} href={`/users/${item.username}`}>{item.username}</Link>
					<span>add</span>
				</li>
			))}
		</ul>
	);
}

export default function Search() {
	return (
		<>
			<SearchUser />
			<Users />
		</>
	);
}