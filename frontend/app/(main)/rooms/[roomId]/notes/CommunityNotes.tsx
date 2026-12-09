"use client"

import { useState, useRef } from "react";
import { FiFileText, FiMoreVertical } from "react-icons/fi";
import { Editor } from "@/components/dynamic-editor";


import { Button } from '../../../../../@/components/ui/button';
import { DeleteNote, SharNote, UpdateNote } from "./noteop";
import {
	Popover,
	PopoverContent,
	PopoverDescription,
	PopoverHeader,
	PopoverTitle,
	PopoverTrigger,
} from "@/components/ui/popover";
import { API } from "@/lib/getAPI";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ErrorCode } from "@/lib/types";
import { redirect } from "next/navigation";
import ErrorPage from "@/components/error-page";

export default  function CommunityNotes({roomId}:any) {
	// let response;

	// try {
	// 	response = await API<any>(`notes/${roomId}/community`, "GET");
	// } catch (error) {
	// 	if (isRedirectError(error)) throw error;
	// 	return <ErrorPage />;
	// }

	// if (!response.ok) {
	// 	if (response.error.code === ErrorCode.NOT_FOUND)
	// 		redirect("/logout");
	// 	return <ErrorPage />;
	// }
	// const test = response.data;
	// console.log(test)
	const tmpNotes = [
		{
			id: "1",
			title: "PostgreSQL Transactions",
			description: "Understanding database transactions.",
			author: "abdessamad",
			createdAt: "2026-12-08"
		},
		{
			id: "2",
			title: "NestJS Guards",
			description: "Protecting API endpoints.",
			author: "achraf",
			createdAt: "2026-12-07"
		},
		{
			id: "3",
			title: "Prisma Relationships",
			description: "Understanding database relationships.",
			author: "youssef",
			createdAt: "2026-12-06"
		}
	];

	const [selectedId, setSelectedId] = useState<string | null>(null);
	const dialogRef = useRef<HTMLDialogElement>(null);

	return (
		<div className="flex flex-col gap-4">
			<p>Community Notes</p>

			<dialog
				ref={dialogRef}
				className="m-auto w-full max-w-3xl p-4 bg-white rounded-lg backdrop:bg-black/50"
			>
				<h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-3">
					View Note
				</h2>
				<Editor
					initialContent={[
						{
							type: "heading",
							content: "PostgreSQL Transactions"
						},
						{
							type: "paragraph",
							content: "A transaction groups multiple database operations."
						}
					]}
					editable={false}
				/>

				<button
					className="flex justify-end px-4 py-2 border border-gray-300 rounded-md
                   text-sm text-gray-600 cursor-pointer hover:bg-gray-100"
					onClick={() => dialogRef.current?.close()}>
					Close
				</button>
			</dialog>

			{tmpNotes.map((note) => (
				<div
					key={note.id}
					className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col gap-2"
				>
					<div className="flex items-center justify-between">

						<div className="flex items-center gap-2">
							<FiFileText className="text-indigo-500" size={20} />
							<button
								type="button"
								className="text-lg font-semibold text-gray-900 cursor-pointer text-left"
								onClick={() => {
									setSelectedId(note.id)
									dialogRef.current?.showModal()
								}}
							>
								{note.title}
							</button>
						</div>
						<Popover>
							<PopoverTrigger render={<Button className="cursor-pointer">⋮</Button>} />
							<PopoverContent className="w-50 ring-0! border border-gray-300! bg-white">
								<DeleteNote roomId={roomId} noteId={note.id}/>
								<UpdateNote />
								<SharNote />
							</PopoverContent>
						</Popover>
					</div>

					<p className="text-sm text-gray-500">
						{note.description}
					</p>

					<div className="flex items-center justify-between border-t border-gray-200 pt-3">
						<span className="text-sm text-gray-500">
							{note.author}
						</span>

						<span className="text-sm text-gray-500">
							{note.createdAt}
						</span>
					</div>
				</div>
			))}
		</div>
	)
}
