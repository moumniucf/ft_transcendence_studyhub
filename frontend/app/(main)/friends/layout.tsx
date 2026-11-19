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
				<h1 className="max-md:text-3xl text-4xl font-semibold">Friends</h1>
				<Link
					href={"/friends/search"}
					className="hover:scale-95 hover:opacity-80 duration-300 max-md:text-[14px] max-md:py-2 max-md:px-3 bg-(--specific-color) py-2.5 px-5 rounded-[5px] text-white"
				>
					add friends
				</Link>
			</div>
			<div className="w-full max-md:justify-between flex  gap-x-5 border-b border-solid border-[#687690]">
				{Path.map(i => (
					<Link
						key={i.name}
						className={`max-md:text-[12px] py-3 px-2 text-center ${currentPathName === i.path ? 'text-(--specific-color) border-b-[3px] border-solid border-(--specific-color)' : 'hover:text-black text-[#687690]'}`}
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
		<section className="w-180 max-lg:w-full m-auto h-full flex flex-col items-center gap-y-7.5">
			<StaticFriendPage />
			{children}
		</section>
	);
}