'use client'

import Button from "@/components/button";
import { ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { ChangeEvent } from "react";
import { API } from "@/lib/getAPI";
import { ErrorCode, User } from "@/lib/types";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import { Picture } from "@/components/Picture";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { FiUpload } from "react-icons/fi";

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
	let res;
	try {
		res = await API(path, method, formData);
	} catch (error) {
		if (isRedirectError(error)) throw error;
		ErrorToaster("Oops! Something went wrong");
		return false;
	}
	if (!res.ok) {
		//console.log("error: ", res.error);
		if (res.error.code == ErrorCode.NOT_FOUND) ErrorToaster(res.error.message) //! change condition
		else ErrorToaster("Oops! Something went wrong");
		return false;
	}
	SuccessToaster("Avatar changed");
	refresh();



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
	let res;
	try {
		res = await API(path, method);
	} catch (error) {
		if (isRedirectError(error)) throw error;
		ErrorToaster("Oops! Something went wrong");
		return false;
	}
	if (!res.ok) {
		if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
		ErrorToaster("Oops! Something went wrong");
		return false;
	}
	SuccessToaster("Avatar Deleted");
	refresh();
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
			<h3 className="max-md:text-[18px] max-md:pl-1 text-[20px] font-semibold w-full">Change Avatar</h3>
			<div className="flex max-md:flex-col items-center max-md:mb-2 gap-5">
				<Picture size={"size-30"} path={`${GetAvatarPath(user.avatar)}`} shadow={true} />
				<div className="flex flex-col justify-center items-start gap-5">
					<div className="max-md:text-center">
						<h3 className="text-[15px]">Your profile picture</h3>
						<p className="text-gray-500 text-[12px] max-md:pl-1">support png, jpg, jpeg and webp</p>
					</div>
					<form className="flex justify-center items-center gap-2">
						<label
							htmlFor="avatar"
							className="flex items-center gap-2 cursor-pointer text-white bg-(--specific-color) rounded-md px-4 py-2 text-sm font-medium hover:scale-x-95"
						>
							<FiUpload />
							upload
						</label>
						<input
							id="avatar"
							type="file"
							name="avatar"
							accept=".jpg, .png, .jpeg, .webp"
							className="hidden"
							onChange={(event) => changeAvatar("users/me/avatar", "PUT", event, router)}
						/>
						<Button
							onClick={(event) => { event.preventDefault(); deleteAvatar("users/me/avatar", "DELETE", router) }}
							className="cursor-pointer duration-300 px-4 border-none hover:bg-gray-300 hover:text-gray-600"
							bgColor="bg-transparent" textColor="text-gray-400">
							remove
						</Button>
					</form>
				</div>
			</div>
		</div>
	);
}