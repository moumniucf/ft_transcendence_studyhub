import ErrorPage from "@/components/error-page";
import NoteEditor from "@/components/note-editor";
import { API } from "@/lib/getAPI";
import { Note } from "@/lib/types";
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
    console.log(res.error)
    return <ErrorPage />
  }

  return (
    <NoteEditor
      noteId={res.data.id}
      initialContent={res.data.content}
      state="static"
    />
  )
}