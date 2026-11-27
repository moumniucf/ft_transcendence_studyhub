import { Editor } from "@/components/dynamic-editor";
import NoteEditor from "@/components/note-editor";
import { PartialBlock } from "@blocknote/core";

export default function EditNote() {
	const initialContent: PartialBlock[] = [
		{
			type: "paragraph",
			content: "Add your edit here the room owner will review it, if it accepted it will show in the notes page soon (don't forget o remove this line)"
		},
	];

	return (
		<NoteEditor
			noteId="7151c077-2c75-4869-b37d-684b6f7662a1"
			initialContent={initialContent}
			state="edit"
			editable
		/>
	)
}