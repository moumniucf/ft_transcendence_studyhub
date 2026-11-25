import { Editor } from "@/components/dynamic-editor";

export default function MyEditor() {

  return (
    <>
      <div className="flex-1 bg-white border border-gray-200 rounded-md">
        <Editor />
      </div>
      <div className="w-full h-6 sm:hidden"></div>
    </>
  )
}