"use client";

import { CurrentUserContext } from "@/lib/auth-provider";
import { CurrentRoomContext } from "@/lib/room-provider";
import Link from "next/link";
import { redirect, usePathname } from "next/navigation";
import { useContext } from "react";
import { AiOutlineGlobal } from "react-icons/ai";
import { FaArrowLeft } from "react-icons/fa";

export default function RoomLayout({ children }: { children: React.ReactNode }) {
  const room = useContext(CurrentRoomContext);
  const user = useContext(CurrentUserContext);
  const pathname = usePathname();

  if (!room) redirect("/rooms");

  const tabs = [
    { label: "Notes", path: "notes" },
    { label: "Chat", path: "chat" },
    { label: "Files", path: "files" },
    user?.id === room.ownerId ? { label: "Approve", path: "approve" } : { label: "Edit Note", path: "edit" },
  ];

  return (
    <div className="flex flex-col gap-4 h-full min-h-0">
      <div className="flex items-center gap-3">
        <Link href="/rooms" className="text-gray-400 hover:text-gray-700">
          <FaArrowLeft />
        </Link>
        <div className="flex gap-2 items-center">
          <AiOutlineGlobal className="p-2 size-8 bg-indigo-50 text-indigo-500 rounded-lg" />
          <div className="flex-1">
            <h1 className="text-sm font-semibold text-gray-900">{room.name}</h1>
            <p className="text-xs text-gray-400">{room.description}</p>
          </div>
        </div>
      </div>
      <div className="flex max-md:justify-between md:gap-4 border-b border-gray-200">
        {tabs.map((tab) => {
          const href = `/rooms/${room.id}/${tab.path}`;
          const active = pathname === href;
          return (
            <Link
              key={tab.path}
              href={href}
              className={`px-3 py-2.5 text-sm font-medium border-b-2 ${
                active ? "border-indigo-500 text-indigo-600" : "text-gray-500 border-transparent"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>
      {children}
    </div>
  );
}
