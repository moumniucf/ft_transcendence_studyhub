import ErrorPage from "@/components/error-page";
import NoteEditor from "@/components/note-editor";
import { API } from "@/lib/getAPI";
import { Note } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export default async function Approve({ params }: { params: Promise<{ roomId: string }> }) {
  // check role
  let res1;
  let res2;
  const { roomId } = await params;

  try {
    res1 = await API<Note>(`notes/${roomId}`, "GET");
    res2 = await API<{
      data: [{
        id: string;
        content: PartialBlock[];
        roomId: string;
        userId: string;
      }]
    }>(`notes/get-edits/${roomId}`, "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res1.ok || !res2.ok) {
    return <ErrorPage />
  }

  const initialContent: PartialBlock[] = Array.isArray(res1.data.content)
    ? res1.data.content
    : [{ "type": "paragraph", "content": "the note page is Empty try add some" }];

  return (
    <div className="w-full flex gap-4">
      <div className="flex-1">
        <NoteEditor noteId={res1.data.id} head="Room Note" initialContent={initialContent} editable />
      </div>
      <div className="flex-1 flex flex-col gap-4">

        {res2.data.data.map((note) => (
            <NoteEditor key={note.id} noteId={note.id} head="Edit Request" state="solve" initialContent={
              Array.isArray(note.content)
                ? note.content
                : [{ "type": "paragraph", "content": "this note is Empty" }]
            } />
        ))}
      </div>
    </div>

  )
}