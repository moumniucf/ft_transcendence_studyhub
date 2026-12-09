"use client"

import NoteEditor from "@/components/note-editor";
import { Note } from "@/lib/types";
import { useState } from "react";
import CommunityNotes from "./CommunityNotes";
import { CreatNote } from "./noteop";
import { useParams } from "next/navigation";


export default function NotesTabs(
{ note }: { note: Note }){

  const [active, setActive] = useState<"room" | "community">("room");
  const params = useParams();
  const roomId = (params.id || params.roomId) as string;
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-row items-center justify-between gap-4">
          <CreatNote roomId={roomId}/>
        </div>
        <div className="flex w-fit gap-1 bg-gray-200 p-1 rounded-lg">

          <button
            className={`px-4 py-2 text-sm font-medium rounded-md cursor-pointer
              ${active === "room"
                ? "bg-indigo-500 text-white"
                : "text-gray-600 hover:bg-gray-300"}
            `}
            onClick={() => setActive("room")}>
            Room Note
          </button>

          <button
            className={`px-4 py-2 text-sm font-medium rounded-md cursor-pointer
              ${active === "community"
                ? "bg-indigo-500 text-white"
                : "text-gray-600 hover:bg-gray-300"}
            `}
            onClick={() => setActive("community")}>
              Community Notes
          </button>
        </div>


        {active === "room" ? (

          <NoteEditor
            noteId={note.id}
            initialContent={note.content}
            state="static"
          />
        ) : (
          <CommunityNotes roomId={roomId}/>
        )}
      </div>
    );
}
