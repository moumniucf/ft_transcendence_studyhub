'use server'

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function API(path: string, method: string) {
	const token = (await cookies()).get("token")?.value;

	const res = await fetch("http://localhost:3001/api/" + path, {
		method,
		headers: { Authorization: `Bearer ${token}`, },
		cache: 'no-store'
	});

	if (!res.ok)
		throw Error("Can not fetch data");
	
	const data = await res.json();

	if (data.code === "INVALID_TOKEN")
		redirect("/logout");

	return data;
}