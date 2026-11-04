export function GetAvatar(name: string): string {
	return (`${process.env.NEXT_PUBLIC_API_URL}${name}`)
}