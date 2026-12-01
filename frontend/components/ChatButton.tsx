import Link from "next/link";
import { PiChatBold } from "react-icons/pi";

export function ChatButton({ full }: { full: boolean }) {
	return (
		<Link
			href={`/chat`}
			className={`${full ? 'max-md:w-full' : ''} bg-(--specific-color) py-3 px-5 rounded-md text-[#e5ebff] cursor-pointer duration-200 hover:scale-95 hover:opacity-80 flex justify-center items-center gap-2`}
		>
			<PiChatBold size={20} />
			chat
		</Link>
	);
}