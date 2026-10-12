'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

function StaticFriendPage() {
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
			<div className="w-full h-max flex justify-between items-center">
				<div>
					<h1 className="max-md:text-3xl text-4xl font-semibold">Friends</h1>
					<span className="max-md:text-[14px] text-[#687690]">You have 6 friends</span>
				</div>
				<Link href={"/friends/search"} className="max-md:text-[14px] max-md:py-2 max-md:px-3 bg-(--specific-color) py-2.5 px-5 rounded-[5px] text-white">add friends</Link>
			</div>
			<div className="w-full flex gap-x-5 border-b border-solid border-[#687690]">
				{Path.map(i => (
					<Link
						key={i.name}
						className={`max-md:text-[14px] p-3.5 text-center text-[#687690] ${currentPathName === i.path ? 'text-(--specific-color) border-b-[3px] border-solid border-(--specific-color)' : 'hover:text-black'}`}
						href={i.path} >
						{i.name}
					</Link>
				))}
			</div>
		</>
	);
}


export default function RootLayout({ children }: { children: React.ReactNode; }) {
	return (
		<section className="w-250 max-lg:w-160 max-md:w-100 max-md:px-5 h-full m-auto py-7.5 px-5 flex flex-col items-center gap-y-7.5">
			<StaticFriendPage />
			{children}
		</section>
	);
}