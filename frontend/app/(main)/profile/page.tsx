"use client";

import NavLink from "@/components/nav-link";
import { Picture } from "@/components/Picture";
import StateBox from "@/components/state-box";
import StaticCard from "@/components/staticCard";
import { CurrentUserContext } from "@/lib/auth-provider";
import { GetAvatarPath } from "@/lib/getAvatarPath";
import { DashboardDto } from "@/lib/types";
import Link from "next/link";
import { useContext } from "react";
import { CiCalendar } from "react-icons/ci";
import { FiBookOpen, FiClock, FiFileText, FiUsers } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import { LuPen } from "react-icons/lu";
import { string } from "zod";

export default function MyProfile({dashboard}:{dashboard: DashboardDto}) {

  const user = useContext(CurrentUserContext);

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto">
      <div
        className="
        pt-22 pb-4 px-8 rounded-xl border border-gray-200 bg-white
        relative before:absolute before:rounded-t-xl
        before:left-0 before:top-0 before:h-36 before:w-full
        before:bg-linear-to-bl before:from-indigo-600 before:to-indigo-400    
        "
      >
        <div className="flex justify-between items-end">
          <Picture size={"size-26"} path={GetAvatarPath(user?.avatar ?? "")} shadow={false}></Picture>
          <Link
            href="/settings"
            className="flex h-10 items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-white bg-indigo-500 hover:bg-indigo-600"
          >
            <LuPen />
            Edit Profile
          </Link>
        </div>
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-gray-900">{user?.fullname}</h2>
            <p className="text-sm text-gray-500">@{user?.username}</p>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed wrap-anywhere">{user?.bio}</p>
          <div className="flex flex-col sm:flex-row gap-4 text-gray-500">
            <span className="flex items-center gap-1">
              <HiOutlineMail />
              {user?.email}
            </span>
            <span className="flex items-center gap-1">
              <CiCalendar />
              Joined{" "}
              {user?.createdAt &&
                new Date(user.createdAt).toLocaleDateString("en-Us", {
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
            </span>
          </div>
        </div>
      </div>
      {/* <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StaticCard files={files} friends={friends} studying={studying} />
        <StateBox icon={FiBookOpen} title="Rooms" total="7" />
        <StateBox icon={FiUsers} title="Friends" total={friends} />
        <StateBox icon={FiClock} title="Hours" total={studying} />
        <StateBox icon={FiFileText} title="Files" total={files} />
      </div> */}
    </div>
  );
}
