import Link from "next/link";
import { IoSearch } from "react-icons/io5";

export function NoResult({ message }: { message: string }) {
	return (
		<div className="h-50 flex flex-col justify-center items-center gap-5">
			<p className="max-md:text-[20px] text-[#8d9ab3] text-3xl">
				{message}
			</p>
			<Link
				href={'/friends/search'}
				className="flex justify-center items-center gap-2.5 duration-300 bg-(--specific-color) hover:scale-95 p-3  rounded-md text-white"
			>
				<IoSearch
					fontSize={20}
					color="white"
				/>
				Find peoples
			</Link>
		</div>
	)
}