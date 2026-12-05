"use client";

import Logo from "./logo";
import NavLink from "./nav-link";
import { RxHamburgerMenu, RxPeople, RxPerson } from "react-icons/rx";
import { FaRegFolderOpen } from "react-icons/fa";
import { PiChatBold } from "react-icons/pi";
import { HiOutlineBookOpen } from "react-icons/hi";
import { LuLayoutDashboard, LuLifeBuoy, LuSettings } from "react-icons/lu";
import { MdLogout } from "react-icons/md";
import { FiShield } from "react-icons/fi";
import Link from "next/link";
import { formatFileSize } from "@/app/(main)/files/utils";

const mainLinks = [
  { to: "/dashboard", label: "Dashboard", icon: <LuLayoutDashboard /> },
  { to: "/rooms", label: "Rooms", icon: <HiOutlineBookOpen /> },
  { to: "/friends", label: "Friends", icon: <RxPeople className="stroke-[0.5px]" /> },
  { to: "/chat", label: "Chat", icon: <PiChatBold /> },
  { to: "/files", label: "Files", icon: <FaRegFolderOpen /> },
];

const footerLinks = [
  { to: "/profile", label: "Profile", icon: <RxPerson /> },
  { to: "/admin", label: "Admin", icon: <FiShield /> },
  { to: "/settings", label: "Settings", icon: <LuSettings /> },
  { to: "/support", label: "Help & Support", icon: <LuLifeBuoy /> },
  {
    to: "/logout",
    label: "Logout",
    icon: <MdLogout />,
    style: "text-zinc-400 hover:text-red-500 hover:bg-zinc-800",
  },
];

export default function Aside({
  isOpen,
  setIsOpen,
  role,
  totalSize,
}: {
  isOpen: boolean,
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>,
  role: string
  totalSize: number | null
}) {

  const maxStorage = 1024 * 1024 * 1024;

  const percentage = Math.min( ((totalSize ?? 0) / maxStorage) * 100, 100)

  return (
    <aside
      className={` 

      fixed left-0 z-50
      flex h-dvh min-w-56 flex-col
      border-r border-zinc-800 bg-zinc-900 font-medium
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
      lg:sticky lg:top-0 lg:translate-x-0
    `}
    >
      <div className="flex justify-between h-14 px-4 items-center border-b border-zinc-800">
        <Link href="/dashboard" onClick={() => setIsOpen(false)}>
            <Logo />
          </Link>
        <button type="button" className="lg:hidden cursor-pointer" onClick={() => setIsOpen(false)}>
          <RxHamburgerMenu className="size-5 text-zinc-500 hover:text-zinc-100" />
        </button>
      </div>
      <nav className="flex-1 px-3 py-3 space-y-0.5">
        <ul className="flex flex-col gap-0.5">
          {mainLinks.map(({ to, label, icon }) => (
            <li key={to}>
              <NavLink to={to} label={label} onClick={() => setIsOpen(false)}>
                {icon}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {totalSize !== null && (
        <div className="px-5 py-4 space-y-2">
          <div className="flex justify-between text-xs text-[#9f9fa9]">
            <span>Storage</span>
            <span>{percentage.toFixed(1)}%</span>
          </div>
            {/* //! overflow-hidden */}
          <div className="w-full h-1.5 bg-[#3f3f46] overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full"
              style={{width: `${percentage}%`}}
            />
          </div>
          <p className="text-xs text-zinc-500">
            {formatFileSize(totalSize)} / 1 GiB used
          </p>
        </div>
      )}
      <div className="px-3 py-4 border-t border-zinc-800 space-y-0.5">
        {footerLinks
          .filter(({ to }) => to !== "/admin" || role === "OWNER" || role === "ADMIN")
          .map(({ to, label, icon, style }) => (
            <NavLink key={to} to={to} label={label} className={style} onClick={() => setIsOpen(false)}>
              {icon}
            </NavLink>
          ))}
      </div>
      <div className="mt-auto ml-7 px-6 py-4 border-t border-zinc-800 text-xs text-zinc-500 flex gap-x-2 gap-y-1">
        <Link href="/privacy" className="hover:text-zinc-300">Privacy</Link>
        <span>·</span>
        <Link href="/terms" className="hover:text-zinc-300">Terms</Link>
      </div>
    </aside>
  );
}