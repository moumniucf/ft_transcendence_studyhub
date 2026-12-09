"use client"

import NoteEditor from "@/components/note-editor";
import { CommunityNotesResponse, Note } from "@/lib/types";
import { useState } from "react";
import CommunityNotes from "./CommunityNotes";
import { CreatNote } from "./noteop";
import { useParams, useRouter, useSearchParams } from "next/navigation";


export default function NotesTabs(
    { note, community }: { note?: Note; community?: CommunityNotesResponse }
){

  const params = useParams();
  const roomId = (params.id || params.roomId) as string;
  const router = useRouter();

  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");
  const active = tab === "community" ? "community" : "room"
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
            onClick={() => router.push("?tab=room")}>
            Room Note
          </button>

          <button
            className={`px-4 py-2 text-sm font-medium rounded-md cursor-pointer
              ${active === "community"
                ? "bg-indigo-500 text-white"
                : "text-gray-600 hover:bg-gray-300"}
            `}
            onClick={() => router.push("?tab=community")}>
              Community Notes
          </button>
        </div>


        {active === "room" && note &&(

          <NoteEditor
            noteId={note.id}
            initialContent={note.content}
            state="static"
          />
        )}
        
        {active === "community" && community &&(

          <CommunityNotes
            notes={community.communityNote}
            total={community.total}
            roomId={roomId}
          />
        )}
          

      </div>
    );
}
