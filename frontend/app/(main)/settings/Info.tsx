'use client'

import Button from "@/components/button";
import Field from "@/components/field";
import { FiSave } from "react-icons/fi";
import { ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { SubmitEvent} from "react";
import { API } from "@/app/api";
import { ErrorCode, User } from "@/lib/types";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

async function updateInfo(path: string, method: string, event: SubmitEvent<HTMLFormElement>, { refresh }: { refresh: () => void }) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const body = {
	fullname: formData.get("fullname"),
	username: formData.get("username"),
	email: formData.get("email"),
	bio: formData.get("bio"),
  }
  const res = await API(path, method, body);

  if (!res.ok) {
	// console.log("error: ", res.error)
	if (res.error.code === ErrorCode.USERNAME_EXISTS ||
	  res.error.code === ErrorCode.EMAIL_EXISTS ||
	  res.error.code === ErrorCode.BAD_REQUEST) {
	  ErrorToaster(res.error.message)
	  return false;
	}
	else throw new Error("Oops! Something went wrong");
  }
  SuccessToaster("Informations changed");
  refresh();
  return true;
}

export function Info({ user, router }: { user: User, router: AppRouterInstance }) {

  return (
	<div className="w-full bg-white flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
	  <h3 className="max-md:text-[18px] text-[20px] font-semibold w-full">Basic Information</h3>
	  <form
		onSubmit={(event: SubmitEvent<HTMLFormElement>) => updateInfo("users/me", "PATCH", event, router)}
		className="flex flex-col items-end gap-6 w-full"
	  >
		<Field defaultValue={`${user.fullname}`} lable="Full Name" name="fullname" type="text" />
		<Field defaultValue={`${user.username}`} lable="Username" name="username" type="text" />
		<Field defaultValue={`${user.email}`} lable="Email Address" name="email" type="email" />
		<div className="w-full">
		  <p className="text-sm font-medium mb-1.5 text-gray-700">Bio</p>
		  <textarea
			name="bio"
			maxLength={255}
			placeholder="Tell others about yourself..."
			className="w-full h-40 resize-none text-[16px] p-2.5 rounded-md border-solid border border-border outline-none shadow-xs placeholder:text-[#8d9ab3]"
		  />
		</div>
		<Button
		  // onClick={() => InfoToaster("Data Changed")}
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