import NoteEditor from "@/components/note-editor";
import { PartialBlock } from "@blocknote/core";

export default async function EditNote({params}: {params: Promise<{ roomId: string }>}) {

	const { roomId } = await params;

	const initialContent: PartialBlock[] = [
		{
			type: "paragraph",
			content: "Add your edit here the room owner will review it, if it accepted it will show in the notes page soon (don't forget o remove this line)"
		},
	];

	return (
		<NoteEditor
			noteId={roomId}
			initialContent={initialContent}
			state="edit"
			editable
		/>
	)
}