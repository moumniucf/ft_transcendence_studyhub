"use client"

import { useRef } from "react"

export default function () {
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <>
          <button onClick={() => dialogRef.current?.showModal()}
            className="bg-white border border-[#d4d4d8] text-[#3f3f46] px-3 py-2 rounded-md cursor-pointer hover:bg-[#f4f4f5]">
            + New Category
          </button>
          <dialog
            ref={dialogRef}
            className="create-category-dialog space-y-5 bg-white border border-[#e4e4e7] rounded-xl p-6 m-auto"
          >
            <div className="space-y-1">
              <h2 className="text-lg font-semibold">Create Category</h2>
              <p className="text-sm text-[#71717a]">Organize your files with a new category</p>
            </div>
            <div className="">
              <label className="text-sm font-medium" htmlFor="categoryInput">Category name</label>
              <input
                id="categoryInput"
                className="mt-2 border border-[#d4d4d8] outline-none w-full p-2.5 rounded-md"
                type="text"
                maxLength={20}
                placeholder="e.g. Documents"
              />
              <p className="mt-1 text-xs text-[#71717a]">Maximum 20 characters</p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                className="hover:bg-[#f4f4f5] px-4 py-2 cursor-pointer rounded-md"
                onClick={() => dialogRef.current?.close()}
              >
                Cancel
              </button>
              <button
                className="bg-[#0d9488] hover:bg-[#0f766e] px-4 py-2 cursor-pointer text-white rounded-md"
              >
                Create
              </button>
            </div>
          </dialog>
        </>
    )
}
