export function GetAvatarPath(name: string): string {
	return (`${process.env.NEXT_PUBLIC_API_URL}${name}`)
}