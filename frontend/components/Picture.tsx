import Image from "next/image";

export function Picture({ size, path, shadow }: { size: string, path: string, shadow: boolean }) {
	return (

		<div className={`relative outline-2 outline-(--specific-color) overflow-hidden border-2 border-white rounded-full ${size} ${shadow ? 'shadow-[0px_5px_10px_grey]' : ''}`}>
			<Image
				alt="avatar"
				src={path}
				fill
				sizes="200px"
				className="object-cover"
				unoptimized //!boha: for bahmaz line added
			/>
		</div>
	);
}