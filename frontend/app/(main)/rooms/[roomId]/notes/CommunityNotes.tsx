"use client"

import { useState, useRef } from "react";
import { FiFileText, FiMoreVertical, FiSearch } from "react-icons/fi";
import { Editor } from "@/components/dynamic-editor";
import { PartialBlock } from "@blocknote/core";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { CommunityNote } from "@/lib/types";
import { formatUploadDate } from "@/app/(main)/files/utils";

export default function CommunityNotes({ notes, total }: { notes: CommunityNote[]; total: number; }) {

  // const notes = [
  //   {
  //     id: "1",
  //     title: "PostgreSQL Transactions",
  //     description: "Understanding database transactions.",
  //     author: "abdessamad",
  //     createdAt: "2026-12-08",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "FEEEN"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },
  //   {
  //     id: "2",
  //     title: "NestJS Guards",
  //     description: "Protecting API endpoints.",
  //     author: "achraf",
  //     createdAt: "2026-12-07",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "BEKHIIR"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },
  //   {
  //     id: "3",
  //     title: "Prisma Relationships",
  //     description: "Understanding database relationships.",
  //     author: "youssef",
  //     createdAt: "2026-12-06",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "SAFI SIR"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },
  //   {
  //     id: "4",
  //     title: "Threads",
  //     description: "Understanding Threads.",
  //     author: "youssef",
  //     createdAt: "2026-12-06",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "SAFI SIR"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },
  //   {
  //     id: "5",
  //     title: "reycasting",
  //     description: "Understanding reycasting.",
  //     author: "youssef",
  //     createdAt: "2026-12-06",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "SAFI SIR"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },
  //   {
  //     id: "6",
  //     title: "execve",
  //     description: "Understanding execve syscall.",
  //     author: "youssef",
  //     createdAt: "2026-12-06",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "SAFI SIR"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },
  //   {
  //     id: "7",
  //     title: "docker",
  //     description: "Understanding docker containerization.",
  //     author: "youssef",
  //     createdAt: "2026-12-06",
  //     content: [
  //       {
  //         type: "heading",
  //         content: "SAFI SIR"
  //       },
  //       {
  //         type: "paragraph",
  //         content: "A transaction groups multiple database operations."
  //       }
  //     ] as PartialBlock[]
  //   },

  // ];

  const totalPages = Math.ceil(total / 5);
  const searchParams = useSearchParams();
  const router = useRouter();

  const isMine = searchParams.get("isMine") === "true"
  const query = searchParams.get("q") ?? "";
  const currentPage = Number(searchParams.get("page") ?? "1")



  function changeScope(mine: boolean) {
    const params = new URLSearchParams(searchParams.toString());

    if (mine)
      params.set("isMine", "true");
    else
      params.delete("isMine");

    params.delete("page");

    router.push(`?${params.toString()}`);

  }

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNote = notes.find(note => note.id === selectedId);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState(query);

  function changePage(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`?${params.toString()}`)
  }


  function changeSearch(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    value = value.trim()
    params.delete("page")

    if (value === "")
      params.delete("q")
    else
      params.set("q", value);
    router.push(`?${params.toString()}`);
  }

  function handleSearch(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    changeSearch(search);
  }
  return (
    <div className="flex flex-col gap-4">
      <p>Community Notes</p>

      <form
        onSubmit={handleSearch}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          placeholder="Search notes ..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          maxLength={50}
          aria-label="search notes"
          className="bg-white border border-gray-300 rounded-md px-3 py-2 w-full max-w-100"
        />
        <button
          type="submit"
          aria-label="search notes"
          className="bg-white border border-gray-300 rounded-md
                   	p-2.5 text-indigo-500 cursor-pointer hover:bg-indigo-50"
        >
          <FiSearch size={20} />
        </button>
      </form>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => changeScope(false)}
          className={`px-4 py-2 rounded-md cursor-pointer ${!isMine
            ? "bg-indigo-500 text-white"
            : "bg-gray-100 text-gray-600"
            }`}
        >
          All Notes
        </button>

        <button
          type="button"
          onClick={() => changeScope(true)}
          className={`px-4 py-2 rounded-md cursor-pointer ${isMine
            ? "bg-indigo-500 text-white"
            : "bg-gray-100 text-gray-600"
            }`}
        >
          My Notes
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className="m-auto w-full max-w-3xl p-4 bg-white rounded-lg backdrop:bg-black/50"
      >
        <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-3">
          {selectedNote?.title}
        </h2>
        {selectedNote && (

          <Editor
            key={selectedNote.id}
            initialContent={selectedNote.content}
            editable={false}
          />
        )}

        <button
          className="flex justify-end px-4 py-2 border border-gray-300 rounded-md
                   text-sm text-gray-600 cursor-pointer hover:bg-gray-100"
          onClick={() => dialogRef.current?.close()}>
          Close
        </button>
      </dialog>
      {notes.length === 0 && (
        <div className="text-center text-sm text-gray-500 py-8">
          {query
            ? "No matching notes found."
            : isMine
              ? "You haven't created any notes yet."
              : "No community notes yet."}
        </div>
      )}
    
      {notes.map((note) => (
        <div
          key={note.id}
          className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col gap-2"
        >
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-2">
              <FiFileText className="text-indigo-500" size={20} />
              <button
                type="button"
                className="text-lg font-semibold text-gray-900 cursor-pointer text-left"
                onClick={() => {
                  setSelectedId(note.id)
                  dialogRef.current?.showModal()
                }}
              >
                {note.title}
              </button>
            </div>

            <button
              type="button"
              aria-label="note options"
              className="text-gray-500 cursor-pointer hover:text-indigo-500"
            >
              <FiMoreVertical size={20} />
            </button>

          </div>

          <p className="text-sm text-gray-500">
            {note.description}
          </p>

          <div className="flex items-center justify-between border-t border-gray-200 pt-3">
            <span className="text-sm text-gray-500">
              {note.owner.fullname}
            </span>

            <span className="text-sm text-gray-500">
              {formatUploadDate(note.createdAt)}
            </span>
          </div>
        </div>
      ))}
      {totalPages > 1 &&
        <div
          className="flex justify-center items-center gap-4 p-4 border-t border-gray-200"
        >
          <button
            className="border border-[#d1d5dc] bg-white text-indigo-700
                      hover:bg-indigo-50 rounded-md px-3 py-2 text-sm cursor-pointer
                      disabled:bg-[#f3f4f6] disabled:text-[#99a1af] disabled:cursor-not-allowed"
            disabled={currentPage === 1}
            onClick={() => changePage(currentPage - 1)}
          >
            Previous
          </button>
          <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
          <button
            className="border border-[#d1d5dc] bg-white text-indigo-700
                      hover:bg-indigo-50 rounded-md px-3 py-2 text-sm cursor-pointer
                      disabled:bg-[#f3f4f6] disabled:text-[#99a1af] disabled:cursor-not-allowed"
            disabled={currentPage === totalPages}
            onClick={() => changePage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      }
    </div>
  )
}
