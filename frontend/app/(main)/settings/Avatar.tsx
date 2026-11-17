'use client'

import Button from "@/components/button";
import { ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { ChangeEvent } from "react";
import { API } from "@/app/api";
import { ApiError, ErrorCode, User } from "@/lib/types";
import { GetAvatarPath } from "@/app/getAvatarPath";
import { Picture } from "@/components/Picture";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { isRedirectError } from "next/dist/client/components/redirect-error";

async function changeAvatar(path: string, method: string, event: ChangeEvent<HTMLInputElement, HTMLInputElement>, { refresh }: { refresh: () => void }) {
	event.preventDefault();
	const limit = 2 * 1024 * 1024;
	const input = event.currentTarget;
	const file = input.files?.[0]
	const form = input.form;

	if (!file || !form) return false;

	//if (file.size > limit) {
	//	ErrorToaster("Upload failed: avatar exceeds 2 MB");
	//	return false;
	//}
	const formData = new FormData(input.form);
	try {
		await API(path, method, formData);
		SuccessToaster("Avatar changed");
		refresh();
	} catch (error) {
		//console.log(error?.constructor?.name, error instanceof Error, Object.keys(error));
		if (isRedirectError(error)) throw error;
		//console.log("error: ", error);
		if (error instanceof ApiError) {
			//console.log("status: ", error.status);
			
			if (error.status === 413) ErrorToaster(error.message)
			if (error.status === 413) ErrorToaster(error.message)
			console.log("error: ", error);
		}
		else ErrorToaster("Oops! Something went wrong");
		return false;
	}



	//const res = await API(path, method, formData);
	//if (!res.ok) {
	//	console.log("error: ", res.error);
	//	throw new Error("Oops! Something went wrong");
	//}
	//SuccessToaster("Avatar changed");
	//refresh();
	return true;
}

async function deleteAvatar(path: string, method: string, { refresh }: { refresh: () => void }) {
	try {
		await API(path, method);
		SuccessToaster("Avatar Deleted");
		refresh();
	} catch (error) {
		if (isRedirectError(error)) throw error;
		if (error instanceof ApiError) {
			//if (error.code === ErrorCode.NOT_FOUND) ErrorToaster(error.message)
			console.log("error: ", error);
		}
		ErrorToaster("Oops! Something went wrong");
		return false;
	}
	//const res = await API(path, method);
	//if (!res.ok) {
	//	//console.log("error: ", res.error);
	//	throw new Error("Oops! Something went wrong");
	//}
	//SuccessToaster("Avatar Deleted");
	//refresh();
	return true;
}

export function Avatar({ user, router }: { user: User, router: AppRouterInstance }) {
	return (
		<div className="w-full flex flex-col gap-6 bg-white relative border border-solid border-border rounded-[10px] max-md:p-2 p-5">
			<div className="w-full">
				<h3 className="max-md:text-[18px] max-md:pl-1 text-[20px] font-semibold">Change Avatar</h3>
				<p className="text-gray-500 text-[12px] max-md:pl-1">support png, jpg, jpeg and webp</p>
			</div>
			<div className="flex flex-col items-center max-md:mb-2 gap-5">
				<Picture size={"size-30"} path={`${GetAvatarPath(user.avatar)}`} shadow={true} />
				<div className="flex justify-center items-center max-md:gap-1.5 gap-3 w-full">
					<form className=" duration-300 hover:scale-x-95">
						<label
							htmlFor="avatar"
							className="cursor-pointer text-white bg-(--specific-color) rounded-md px-6 py-2 text-sm font-medium"
						>
							change
						</label>
						<input
							id="avatar"
							type="file"
							name="avatar"
							accept=".jpg, .png, .jpeg, .webp"
							className="hidden"
							onChange={(event) => changeAvatar("users/me/avatar", "PUT", event, router)}
						/>
					</form>
					<Button
						onClick={() => deleteAvatar("users/me/avatar", "DELETE", router)}
						className="cursor-pointer duration-300 hover:scale-x-95 px-6"
						bgColor="bg-[#F6F8FE] border-1 border-solid border-[#afbcdb]" textColor="text-[#687690]">
						remove
					</Button>
				</div>
			</div>
		</div>
	);
}