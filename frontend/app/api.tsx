'use server'

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt, { JwtPayload } from "jsonwebtoken";


//! just test ===================
export async function getUserID() {
	const token = (await cookies()).get("token")?.value;

	if (!token) return null;

	return jwt.verify(token, process.env.JWT_SECRET!, { algorithms: ["HS256"] }) as JwtPayload;
}
//! =============================


export async function API(path: string, method: string) {
	const token = (await cookies()).get("token")?.value;

	const res = await fetch("http://localhost:3001/api/" + path, {
		method,
		headers: { Authorization: `Bearer ${token}`, },
		cache: 'no-store'
	});

	// if (!res.ok)
	// 	throw Error("Can not fetch data");

	const data = await res.json();

	if (data.code === "INVALID_TOKEN")
		redirect("/logout");

	return data;
}