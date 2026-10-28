"use server"

import { API } from "@/app/api";
import { ApiError } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export async function CheckActions(path: string, method: string) {
	try {
		await API(path, method);
		return { ok: true };
	} catch (error) {
		if (isRedirectError(error)) throw error;

		if (error instanceof ApiError) {
			return {
				ok: false,
				code: error.code,
				message: error.message
			};
		}

		throw new Error("Oops! Something went wrong")
	}
}