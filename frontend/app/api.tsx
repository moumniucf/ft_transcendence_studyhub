export async function API(path: string, method: string) {
	const res = await fetch("http://localhost:3001/api/" + path, { method });

	console.log(res)

	if (!res.ok)
		throw new Error("can not fetch data");

	return res.json();
}