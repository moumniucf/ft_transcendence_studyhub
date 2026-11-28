'use client'

import { Editor } from "@/components/dynamic-editor";
import { API } from "@/lib/getAPI";
import { Message } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { useState } from "react";
import { ErrorToaster, SuccessToaster } from "./Toasts";
import { useRouter } from "next/navigation";

export default function NoteEditor({
  noteId,
  initialContent,
  editable = false,
  state = "save",
  head,
}: {
  noteId: string,
  initialContent: PartialBlock[],
  editable?: boolean,
  state?: string,
  head?: string,

}) {
  const [content, setContent] = useState<PartialBlock[]>(initialContent);
    const [resetKey, setResetKey] = useState(0);
  const router = useRouter();

  async function handleSave() {
    let res;

    try {
      res = await API<Message>(`notes/${noteId}`, "PATCH", { content });
    }
    catch (error) {
      if (isRedirectError(error)) throw error;
      ErrorToaster("Oops! Something went wrong");
      return;
    }

    if (!res.ok) {
      ErrorToaster(res.error.message);
      const str: string = (res.error.details && res.error.details[0]) || ""
      ErrorToaster(str);
      return;
    }

    SuccessToaster(res.data.message)
    router.refresh();
  }

  async function handleEdit() {
    let res;

    try {
      res = await API<Message>(`notes/send-edits/${noteId}`, "POST", { content });
    }
    catch (error) {
      if (isRedirectError(error)) throw error;
      ErrorToaster("Oops! Something went wrong");
      return;
    }

    if (!res.ok) {
      ErrorToaster(res.error.message);
      const str: string = (res.error.details && res.error.details[0]) || ""
      ErrorToaster(str);
      return;
    }

    SuccessToaster(res.data.message)
    setContent([
      {
        type: "paragraph",
        content: "Add your edit here the room owner will review it, if it accepted it will show in the notes page soon (don't forget o remove this line)"
      },
    ])
    setResetKey((k) => k + 1);
  }

  async function handleDelete() {
    let res;

    try {
      res = await API<Message>(`notes/delete-edits/${noteId}`, "DELETE");
    }
    catch (error) {
      if (isRedirectError(error)) throw error;
      ErrorToaster("Oops! Something went wrong");
      return;
    }

    if (!res.ok) {
      ErrorToaster(res.error.message);
      return;
    }

    SuccessToaster("edit solved")
    router.refresh();
  }

  return (
    <>
      <div className="flex flex-col gap-2 rounded-lg border border-gray-300 p-2">
        {head && <span className="text-sm text-gray-500">{head}</span>}
        {
          state === "solve" ?
            <button className="w-20 px-4 py-2 bg-indigo-500 rounded-md cursor-pointer text-gray-100 hover:bg-indigo-600" onClick={handleDelete}>
              Solve
            </button>
            : state === "save" ?
              <button className="w-20 px-4 py-2 bg-indigo-500 rounded-md cursor-pointer text-gray-100 hover:bg-indigo-600" onClick={handleSave}>
                save
              </button>
              : state === "edit" ?
                <button className="w-20 px-4 py-2 bg-indigo-500 rounded-md cursor-pointer text-gray-100 hover:bg-indigo-600" onClick={handleEdit}>
                  send
                </button>
                :
                ""
              }

        <div className="flex-1 bg-white border border-gray-200 rounded-md">
          <Editor
            key={resetKey}
            initialContent={content}
            editable={editable}
            onChange={(blocks) => {
              setContent(blocks)
            }}
          />
        </div>
        <div className="w-full h-6 sm:hidden"></div>
      </div>
    </>
  )
}