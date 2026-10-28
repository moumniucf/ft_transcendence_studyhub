'use client'

import Image from "next/image";
import Profile from "@/public/profile.svg"
import { TbUpload } from "react-icons/tb";
import Button from "@/components/button";
import Field from "@/components/field";
import { FiSave } from "react-icons/fi";
import { GoTrash } from "react-icons/go";
import { ConfirmToaster, ErrorToaster, InfoToaster, SuccessToaster, WarningToaster } from "@/components/Toasts";
import Header from "@/components/header";

function DeleteAccount() {
  return (
    <div className="w-full flex flex-col items-end gap-2 border border-solid border-border rounded-[10px] p-5">
      <h3 className="w-full text-[20px] font-semibold">Delete Account</h3>
      <p className="w-full text-gray-500 text-sm pb-2">You are about to permanently delete your account and all associated data. We can not restore it after this step</p>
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
    <div className="w-full flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] p-5">
      <h3 className="text-[20px] font-semibold w-full">Change Password</h3>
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
    <div className="w-full flex flex-col items-end gap-6 border border-solid border-border rounded-[10px] p-5">
      <h3 className="text-[20px] font-semibold w-full">Basic Information</h3>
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

function ProfilePicture() {
  return (
    <div className="w-full relative h-70 border border-solid border-border rounded-[10px] p-5">
      <h3 className="mb-4 text-[20px] font-semibold">Profile Picture</h3>
      <div className="w-full h-5/10 bg-(--specific-color) rounded-t-[10px]"></div>
      <div className="absolute bottom-5 left-10 w-max flex items-end gap-10">
        <div className="w-max relative">
          <Image className="border-4 border-white rounded-full shadow-[0px_5px_5px_#afbcdb]" src={Profile} alt="profile" width={100} preload />
          <button
            onClick={() => ErrorToaster("Upload Failed. Try again")}
            className="hover:scale-90 absolute -bottom-1.25 -right-3 rounded-full duration-300  cursor-pointer bg-(--specific-color) text-white p-2">
            <TbUpload fontSize={20} />
          </button>
        </div>
        <div className="flex flex-col">
          <p className="text-gray-800 text-[17px] font-semibold">name of user</p>
          <p className="text-gray-600 text-[15px]">email of user</p>
        </div>
      </div>
    </div>
  );
}


export default function Settings() {
  return (
    <>
      <Header label="Settings"></Header>
      <main className="flex-1">
        <section className="max-md:px-5 m-auto py-7.5 px-5 flex flex-col items-center gap-y-7.5">
          <div className="flex flex-col gap-1.5 w-full">
            <h1 className="text-4xl font-semibold">Settings</h1>
            <p className="text-[#687690]">Manage your account preferences</p>
          </div>
          <div className="w-full lg:w-7/10 flex flex-col justify-center items-start gap-y-5 pb-10">
            <ProfilePicture />
            <Info />
            <Password />
            <DeleteAccount />
          </div>
        </section>
      </main>
    </>
  );
}