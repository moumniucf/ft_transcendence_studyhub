'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { use } from "react";

import { AiOutlineGlobal } from "react-icons/ai";
import { FaArrowLeft } from "react-icons/fa";


export default function Room({ children, params }: { children: React.ReactNode, params: Promise<{ roomId: String }> }) {
  const { roomId } = use(params);
  const pathname = usePathname()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Link href={"/rooms"} className="text-gray-400 hover:text-gray-700 cursor-pointer">
          <FaArrowLeft />
        </Link>
        <div className="flex gap-2 items-center">
          <AiOutlineGlobal className="p-2 size-8 bg-indigo-50 text-indigo-500 rounded-lg" />
          <div className="flex-1">
            <h1 className="text-sm font-semibold text-gray-900">Algorithms Study Group</h1>
            <p className="text-xs text-gray-400">12 members · Computer Science</p>
          </div>
        </div>
      </div>
      <div className="flex max-md:justify-between md:gap-4 border-b border-gray-200">
        <Link
          className={`px-3 py-2.5 text-sm font-medium border-b-2 cursor-pointer ${pathname === `/rooms/${roomId}/notes` ? "border-indigo-500 text-indigo-600" : "text-gray-500 border-transparent"}`}
          href={`/rooms/${roomId}/notes`}
        >
          Notes
        </Link>
        <Link
          className={`px-3 py-2.5 text-sm font-medium border-b-2 cursor-pointer ${pathname === `/rooms/${roomId}/chat` ? "border-indigo-500 text-indigo-600" : "text-gray-500 border-transparent"}`}
          href={`/rooms/${roomId}/chat`}
        >
          Chat
        </Link>
        <Link
          className={`px-3 py-2.5 text-sm font-medium border-b-2 cursor-pointer ${pathname === `/rooms/${roomId}/files` ? "border-indigo-500 text-indigo-600" : "text-gray-500 border-transparent"}`}
          href={`/rooms/${roomId}/files`}
        >
          Files
        </Link>
        {/* { false ?  */}
        <Link
          className={`px-3 py-2.5 text-sm font-medium border-b-2 cursor-pointer ${pathname === `/rooms/${roomId}/approve` ? "border-indigo-500 text-indigo-600" : "text-gray-500 border-transparent"}`}
          href={`/rooms/${roomId}/approve`}
        >
          Approve
        </Link>
        {/* : */}
                <Link
          className={`px-3 py-2.5 text-sm font-medium border-b-2 cursor-pointer ${pathname === `/rooms/${roomId}/edit` ? "border-indigo-500 text-indigo-600" : "text-gray-500 border-transparent"}`}
          href={`/rooms/${roomId}/edit`}
        >
          Edit Note
        </Link>
        {/* } */}
      </div>
      {children}
    </div>
  )
}