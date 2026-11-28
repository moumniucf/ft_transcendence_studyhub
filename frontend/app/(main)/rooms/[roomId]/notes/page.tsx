import ErrorPage from "@/components/error-page";
import NoteEditor from "@/components/note-editor";
import { API } from "@/lib/getAPI";
import { Note } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export default async function RoomNote({params}: {params: Promise<{ roomId: string }>}) {

  const { roomId } = await params;
  let res;

  try {
    res = await API<Note>(`notes/${roomId}`, "GET");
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
    : [
        { type: "paragraph", "content": "No notes added yet, try click on edit notes to add some" },
        { type: "paragraph","content": [] }
      ];

  return (
    <NoteEditor
      noteId={res.data.id}
      initialContent={initialContent}
      state="static"
    />
  )
}