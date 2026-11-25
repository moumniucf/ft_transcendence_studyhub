import ErrorPage from "@/components/error-page";
import NoteEditor from "@/components/note-editor";
import { API } from "@/lib/getAPI";
import { Note } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export default async function RoomNote() {

  let res;

  try {
    res = await API<Note>("notes/a671770f-0a72-4a34-bac1-8c080c4a2c91", "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res.ok) {
    return <ErrorPage />
  }

  const initialContent: PartialBlock[] =  Array.isArray(res.data.content)
    ? res.data.content
    : [{ "type": "paragraph", "content": "the note page is Empty try add some" }];

  return (
    <NoteEditor noteId={"a671770f-0a72-4a34-bac1-8c080c4a2c91"} initialContent={initialContent} editable />
  )
}