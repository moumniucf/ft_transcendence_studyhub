import Link from "next/link";
import styles from "./friends.module.css";

function Static() {
	return (
		<>
			<div className={styles.Header}>
				<div>
					<h1>Friends</h1>
					<span>You have 6 friends</span>
				</div>
				<Link href={"./search"} className={styles.AddFriendLink}>add friends</Link>
			</div>
			<div className={styles.List}>
				<Link href={"/friends"}>Your Friends</Link>
				<Link href={"/friends/requests"}>Requests</Link>
				<Link href={"/friends/search"}>Find peoples</Link>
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