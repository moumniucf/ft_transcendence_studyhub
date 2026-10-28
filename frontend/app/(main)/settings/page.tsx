'use client'

import Image from "next/image";
import Profile from "@/public/profile.svg"
import { TbUpload } from "react-icons/tb";
import Button from "@/components/button";
import Field from "@/components/field";
import { FiSave } from "react-icons/fi";
import { GoTrash } from "react-icons/go";
import { ConfirmToaster, ErrorToaster, InfoToaster, SuccessToaster, WarningToaster } from "@/components/Toasts";

function DeleteAccount() {
  return (
    <div className="w-full bg-white flex flex-col items-end gap-2 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="w-full max-md:text-[18px] text-[20px] font-semibold">Delete Account</h3>
      <p className="w-full text-gray-500 max-md:text-[11px] text-sm pb-2">You are about to permanently delete your account and all associated data. We can not restore it after this step</p>
      <Button
        onClick={() => ConfirmToaster("Are you sure you want to delete your account?", () => SuccessToaster("Account Deleted"))}
        textColor="text-red-500"
        bgColor="bg-white"
        className="w-max cursor-pointer hover:bg-red-500 hover:text-white duration-300">
        <GoTrash />
        Delete Account
      </Button>
    </div>
  );
}

function Password() {
  return (
    <div className="w-full bg-white flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="max-md:text-[18px] text-[20px] font-semibold w-full">Change Password</h3>
      <Field lable="Current Password" name="current password" type="password" />
      <Field lable="New Password" name="new password" type="password" />
      <Button
        onClick={() => WarningToaster("Data Changed")}
        textColor="text-white"
        bgColor="bg-(--specific-color)"
        className="cursor-pointer hover:scale-95 duration-300" >
        <FiSave />
        Save Changes
      </Button>
    </div>
  );
}

function Info() {
  return (
    <div className="w-full bg-white flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="max-md:text-[18px] text-[20px] font-semibold w-full">Basic Information</h3>
      <Field lable="Full Name" name="Full Name" type="text" />
      <Field lable="Username" name="Username" type="text" />
      <Field lable="Email Address" name="Email Address" type="email" />
      <div className="w-full">
        <p className="text-sm font-medium mb-1.5 text-gray-700">Bio</p>
        <textarea placeholder="Tell others about yourself..." className="w-full h-40 resize-none text-[16px] p-2.5 rounded-md border-solid border border-border outline-none shadow-xs placeholder:text-[#8d9ab3]" />
      </div>
      <Button
        onClick={() => InfoToaster("Data Changed")}
        textColor="text-white"
        bgColor="bg-(--specific-color)"
        className="cursor-pointer hover:scale-95 duration-300" >
        <FiSave />
        Save Changes
      </Button>
    </div>
  );
}

function Avatar() {
  return (
    <div className="w-full flex flex-col gap-5 bg-white relative border border-solid border-border rounded-[10px] max-md:p-3 p-5">
      <h3 className="max-md:text-[18px] text-[20px] font-semibold">Change Avatar</h3>
      <div className="flex items-center gap-5">
        <Image className="border-4 border-white rounded-full shadow-[0px_5px_5px_#afbcdb]" src={Profile} alt="profile" width={100} preload />
        <div className="flex flex-col gap-5">
          <p className="text-gray-500 text-sm">chi7aja 4anzidoha mn be3d b7al support PNG JPG ...</p>
          <div className="flex gap-3">
            <Button className="cursor-pointer hover:scale-95" bgColor="bg-(--specific-color)">change avatar</Button>
            <Button className="cursor-pointer hover:scale-95" bgColor="bg-[#F6F8FE] border-2 border-solid border-[#afbcdb]" textColor="text-[#687690]">remove avatar</Button>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Settings() {
  return (
    <section className="w-200 max-lg:w-150 max-md:w-80 h-full m-auto p-7 flex flex-col items-center gap-y-7.5">
      <div className="flex flex-col gap-1.5 w-full">
        <h1 className="max-md:text-3xl text-4xl font-semibold">Settings</h1>
        <p className="text-[#687690]">Manage your account preferences</p>
      </div>
      <div className="w-full flex flex-col justify-center items-start gap-y-5 pb-10">
        <Avatar />
        <Info />
        <Password />
        <DeleteAccount />
      </div>
    </section>
  );
}