export function Picture({ size, path, shadow }: { size: string, path: string, shadow: boolean }) {
	return (
		<div
			className={`rounded-full ${size} bg-center bg-cover ${shadow? 'shadow-[0px_5px_5px_#afbcdb]': ''}`}
			style={{ backgroundImage: `url('${path}')` }}
		>
		</div>
	);
}