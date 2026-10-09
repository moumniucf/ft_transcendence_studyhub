import Image from "next/image";
import Link from "next/link";
import Profile from "@/public/profile.svg"
import styles from "../friends.module.css"

export default function Requests() {
	return (
		<ul className={styles.peoples}>
			<li className={styles.user}>
				<div>
					<Image src={Profile} alt="profile" width={50}/>
					<Link className={styles.username} href="/">username</Link>
				</div>
				<div>
					<span className={styles.accept}>Accept</span>
					<span className={styles.reject}>Reject</span>
				</div>
			</li>
			<li className={styles.user}>
				<div>
					<Image src={Profile} alt="profile" width={50}/>
					<Link className={styles.username} href="/">username</Link>
				</div>
				<div>
					<span className={styles.accept}>Accept</span>
					<span className={styles.reject}>Reject</span>
				</div>
			</li>
			<li className={styles.user}>
				<div>
					<Image src={Profile} alt="profile" width={50}/>
					<Link className={styles.username} href="/">username</Link>
				</div>
				<div>
					<span className={styles.accept}>Accept</span>
					<span className={styles.reject}>Reject</span>
				</div>
			</li>
			<li className={styles.user}>
				<div>
					<Image src={Profile} alt="profile" width={50}/>
					<Link className={styles.username} href="/">username</Link>
				</div>
				<div>
					<span className={styles.accept}>Accept</span>
					<span className={styles.reject}>Reject</span>
				</div>
			</li>
			<li className={styles.user}>
				<div>
					<Image src={Profile} alt="profile" width={50}/>
					<Link className={styles.username} href="/">username</Link>
				</div>
				<div>
					<span className={styles.accept}>Accept</span>
					<span className={styles.reject}>Reject</span>
				</div>
			</li>
		</ul>
	);
}