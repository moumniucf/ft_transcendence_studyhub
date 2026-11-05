'use client'

import Button from "@/components/button";
import Field from "@/components/field";
import { FiSave } from "react-icons/fi";
import { ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { SubmitEvent } from "react";
import { API } from "@/app/api";
import { ErrorCode } from "@/lib/types";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

async function updatePassword(path: string, method: string, event: SubmitEvent<HTMLFormElement>, { refresh }: { refresh: () => void }) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const body = {
	password: formData.get("password"),
	newPassword: formData.get("newPassword"),
  }
  const res = await API(path, method, body);

  if (!res.ok) {
	// console.log("error: ", res.error)
	if (res.error.code === ErrorCode.UNAUTHORIZED ||
	  res.error.code === ErrorCode.BAD_REQUEST) {
	  ErrorToaster(res.error.message)
	  return false;
	}
	else throw new Error("Oops! Something went wrong");
  }
  SuccessToaster("Password changed");
  refresh();
  return true;
}

export function Password({ router }: { router: AppRouterInstance }) {
  return (
	<div className="w-full bg-white flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
	  <h3 className="max-md:text-[18px] text-[20px] font-semibold w-full">Change Password</h3>
	  <form
		onSubmit={(event: SubmitEvent<HTMLFormElement>) => updatePassword("users/me/password", "PATCH", event, router)}
		className="w-full flex flex-col items-end gap-6"
	  >
		<Field lable="Current Password" name="password" type="password" />
		<Field lable="New Password" name="newPassword" type="password" />
		<Button
		  // onClick={() => WarningToaster("Data Changed")}
		  textColor="text-white"
		  bgColor="bg-(--specific-color)"
		  className="cursor-pointer hover:scale-95 duration-300" >
		  <FiSave />
		  Save Changes
		</Button>
	  </form>
	</div>
  );
}