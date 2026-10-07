import Link from "next/link";
import styles from "../friends.module.css";

type Data = {
	id: string;
	username: string;
	avatar: string
}

function User(props: Data) {
	const path = `/users/${props.username}`
	return (
		<li className={styles.user} key={props.id}>
			<Link className={styles.username} href={path}>{props.username}</Link>
			<span>add</span>
		</li>
	);
}

export default async function Search() {
	const res = await fetch("http://localhost:3001/api/peoples");
	const data: Data[] = await res.json();
	return (
		<ul className={styles.peoples}>
			{data.map(item => <User id={item.id} username={item.username} avatar={item.avatar} key={item.id} />)}
		</ul>
	);
}