import ErrorPage from "@/components/error-page";
import NoteEditor from "@/components/note-editor";
import { API } from "@/lib/getAPI";
import { Note } from "@/lib/types";
import { PartialBlock } from "@blocknote/core";
import { isRedirectError } from "next/dist/client/components/redirect-error";

export default async function Approve() {
  // check role
  let res1;
  let res2;

  try {
    res1 = await API<Note>("notes/a671770f-0a72-4a34-bac1-8c080c4a2c91", "GET");
    res2 = await API<{data: [{
      id: string;
      content: PartialBlock[];
      roomId: string;
      userId: string;
    }]}>("notes/get-edits/a671770f-0a72-4a34-bac1-8c080c4a2c91", "GET");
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
    <div className="w-full flex gap-1">
      <div className="flex-1">
        <NoteEditor noteId={"a671770f-0a72-4a34-bac1-8c080c4a2c91"} initialContent={initialContent} editable />
      </div>
      <div className="flex-1">
        {res2.data.data.map((note) => (
          <NoteEditor key={note.id} noteId={note.id} initialContent={
            Array.isArray(res1.data.content)
              ? res1.data.content
              : [{ "type": "paragraph", "content": "this note is Empty" }]
            } approve />
        ))}
      </div>
    </div>

  )
}