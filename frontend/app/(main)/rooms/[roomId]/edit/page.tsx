import { Editor } from "@/components/dynamic-editor";
import { PartialBlock } from "@blocknote/core";

export default function EditNote() {
	const initialContent: PartialBlock[] = [
		{
			type: "paragraph",
			content: "Welcome to this Note",
		}
	];

	return (
		<>
			<div className="flex-1 bg-white border border-gray-200 rounded-md">
				<Editor editable />
			</div>
			<div className="w-full h-6 sm:hidden"></div>
		</>
	)
}