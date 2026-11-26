'use client'

import { Editor } from "@/components/dynamic-editor";
import { API } from "@/lib/getAPI";
import { Message } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { useState } from "react";
import { ErrorToaster, SuccessToaster } from "./Toasts";

export default function NoteEditor({
  noteId,
  initialContent,
  editable = false,
  approve = false
}: {
  noteId: string,
  initialContent: PartialBlock[],
  editable?: boolean,
  approve?: boolean

}) {
  const [content, setContent] = useState<PartialBlock[]>(initialContent);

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
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        {approve ?
          <button className="w-20 px-4 py-2 bg-indigo-500 rounded-md cursor-pointer text-gray-100 hover:bg-indigo-600" onClick={handleDelete}>
            Solve
          </button>
          :
          <button className="w-20 px-4 py-2 bg-indigo-500 rounded-md cursor-pointer text-gray-100 hover:bg-indigo-600" onClick={handleSave}>
            save
          </button>
        }

        <div className="flex-1 bg-white border border-gray-200 rounded-md">
          <Editor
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