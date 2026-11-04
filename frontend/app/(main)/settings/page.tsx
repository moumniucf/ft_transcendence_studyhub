'use client'

import Button from "@/components/button";
import Field from "@/components/field";
import { FiSave } from "react-icons/fi";
import { GoTrash } from "react-icons/go";
import { ConfirmToaster, ErrorToaster, SuccessToaster } from "@/components/Toasts";
import { SubmitEvent, useContext } from "react";
import { CurrentUserContext } from "@/lib/auth-provider";
import { API } from "@/app/api";
import { useRouter } from "next/navigation";
import { ErrorCode, User } from "@/lib/types";
import { GetAvatar } from "@/lib/avatar";
import { Picture } from "@/components/Picture";

async function deleteAcc(path: string, method: string, { refresh }: { refresh: () => void }) {
  const res = await API(path, method);

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) ErrorToaster(res.error.message)
    else throw new Error("Oops! Something went wrong");
  }
  refresh()
  return true;
}

function DeleteAccount() {
  const router = useRouter();
  return (
    <div className="w-full bg-white flex flex-col items-end gap-2 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="w-full max-md:text-[18px] text-[20px] font-semibold">Delete Account</h3>
      <p className="w-full text-gray-500 max-md:text-[11px] text-sm pb-2">You are about to permanently delete your account and all associated data. We can not restore it after this step</p>
      <Button
        onClick={() => {
          ConfirmToaster("Are you sure you want to delete your account?", () => deleteAcc("users/me", "DELETE", router), "Account Deleted")
        }}
        textColor="text-red-500"
        bgColor="bg-white"
        className="w-max cursor-pointer hover:bg-red-500 hover:text-white duration-300">
        <GoTrash />
        Delete Account
      </Button>
    </div>
  );
}

async function updatePassword(path: string, method: string, event: SubmitEvent<HTMLFormElement>) {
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
  SuccessToaster("Data changed");
  return true;
}

function Password() {
  return (
    <div className="w-full bg-white flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="max-md:text-[18px] text-[20px] font-semibold w-full">Change Password</h3>
      <form
        onSubmit={(event: SubmitEvent<HTMLFormElement>) => updatePassword("users/me/password", "PATCH", event)}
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

async function updateInfo(path: string, method: string, event: SubmitEvent<HTMLFormElement>) {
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
  SuccessToaster("Data changed");
  return true;
}

function Info({ user }: { user: User }) {

  return (
    <div className="w-full bg-white flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="max-md:text-[18px] text-[20px] font-semibold w-full">Basic Information</h3>
      <form
        onSubmit={(event: SubmitEvent<HTMLFormElement>) => updateInfo("users/me", "PATCH", event)}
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

async function changeAvatar(path: string, method: string, event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  //console.log(formData.get("avatar"))
  const body = {
    avatar: formData.get("avatar"),
  }
  const res = await API(path, method, formData);
  if (!res.ok) {
    console.log("error: ", res.error);
    throw new Error("Oops! Something went wrong");
  }
}

function Avatar({ user }: { user: User }) {
  return (
    <div className="w-full flex flex-col gap-8 bg-white relative border border-solid border-border rounded-[10px] max-md:p-2 p-5">
      <div className="w-full">
        <h3 className="max-md:text-[18px] max-md:pl-1 text-[20px] font-semibold">Change Avatar</h3>
        <p className="text-gray-500 text-[12px]">support png, jpg, jpeg and webp</p>
      </div>
      <div className="flex max-md:flex-col items-center max-md:mb-2 gap-5">
        <Picture size={"size-30"} path={`${GetAvatar(user.avatar)}`} shadow={true} />
        <div className="flex flex-col max-md:gap-1.5 gap-3">
          <form
            onSubmit={(event) => changeAvatar('users/me/avatar', "PUT", event)}
            className="flex flex-col gap-4"
          >
            <input
              type="file"
              name="avatar"
              accept=".jpg, .png, .jpeg, .webp"
              required
              className="border p-2 rounded"
            />
            <Button
              className="cursor-pointer duration-300 hover:scale-x-95"
              bgColor="bg-(--specific-color)">
              change
            </Button>
          </form>
          <Button
            className="cursor-pointer duration-300 hover:scale-x-95"
            bgColor="bg-[#F6F8FE] border-1 border-solid border-[#afbcdb]" textColor="text-[#687690]">
            remove
          </Button>
        </div>
      </div>
    </div>
  );
}


export default function Settings() {
  const user = useContext(CurrentUserContext);

  if (!user) throw new Error("Oops! Something went wrong")
  return (
    <section className="w-200 max-lg:w-150 max-md:w-85 h-full m-auto px-2 py-7 flex flex-col items-start gap-y-7.5">
      <div className="flex flex-col gap-1.5 w-full">
        <h1 className="max-md:text-3xl text-4xl font-semibold">Settings</h1>
        <p className="text-[#687690]">Manage your account preferences</p>
      </div>
      <div className="md:w-[75%] w-full flex flex-col justify-center items-start gap-y-5 pb-10">
        <Avatar user={user} />
        <Info user={user} />
        <Password />
        <DeleteAccount />
      </div>
    </section>
  );
}