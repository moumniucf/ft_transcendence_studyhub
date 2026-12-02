import ErrorPage from "@/components/error-page";
import NoteEditor from "@/components/note-editor";
import { API } from "@/lib/getAPI";
import { ErrorCode, Note } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { redirect } from "next/navigation";

export default async function Approve({ params }: { params: Promise<{ roomId: string }> }) {

  let note, edits;
  const { roomId } = await params;

  try {
    [note, edits] = await Promise.all([
      API<Note>(`notes/${roomId}`, "GET"),
      API<{
        data: [{
          id: string;
          content: PartialBlock[];
          roomId: string;
          userId: string;
        }]
      }>(`notes/get-edits/${roomId}`, "GET")
    ]);
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!note.ok || !edits.ok) {
    if (!edits.ok && edits.error.code === ErrorCode.FORBIDDEN)
      redirect(`/rooms/${roomId}`)
    return <ErrorPage />
  }

  return (
    <div className="w-full flex flex-col lg:flex-row gap-4">
      <div className="flex-1">
        <NoteEditor noteId={note.data.id} head="Room Note" initialContent={note.data.content} editable />
      </div>
      <div className="flex-1 flex flex-col gap-4">
        {edits.data.data.map((edit) => (
          <NoteEditor key={edit.id} noteId={edit.id} head="Edit Requests" state="solve" initialContent={edit.content} />
        ))}
      </div>
    </div>

  )
}