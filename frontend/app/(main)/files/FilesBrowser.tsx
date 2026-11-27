"use client"

import { useRef, useState } from "react"
import { formatFileSize, formatUploadDate } from "./utils"
import type { Category, FilesResources } from "./utils";
import ManageCategory from "./ManageCategory";
import EditFile from "./EditFile";
import { getFileAppearance } from "./fileAppearance";
import FileOptions from "./FileOptions";
import CreateCategorty from "./CreateCategorty";

type fileCategory = {
  files: FilesResources[];
  categories: Category[];
}

export default function FilesBrowser({ files, categories }: fileCategory) {
  const categoryDialogRef = useRef<HTMLDialogElement>(null)

  const [selected, setSelected] = useState<number | null>(null)
  const filteredFiles =
    selected === null
      ? files
      : files.filter((file) => file.categoryId === selected)

  const isCategoryEmpty = filteredFiles.length === 0;
  const isFilesEmpty = files.length === 0;
  let message = null;

  const [search, setSearch] = useState<string>("");
  const normalizedSearch = search.trim().toLowerCase()
  const visibleFiles = filteredFiles.filter(
    (file) => file.name.toLowerCase().includes(normalizedSearch))

  if (isFilesEmpty)
    message = "You haven't uploaded any files yet."
  else if (isCategoryEmpty)
    message = "No files in this category."
  else if (visibleFiles.length === 0)
    message = "No matching files found.";
  
  const [selectedFile, setSelectedFile] = useState<FilesResources | null>(null)
  const fileOptionRef = useRef<HTMLDialogElement>(null);
  const editFileRef = useRef<HTMLDialogElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-between mb-3">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="bg-white my-6 outline-none w-full max-w-100 border border-[#d4d4d8] py-2.5 px-3 rounded-md"
          type="search"
          placeholder="Search files..."
        />
        <CreateCategorty />
      </div>
      <div className="w-full min-w-0 max-w-full">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            className={`
            ${selected === null ? "bg-[#0d9488] text-white" : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#3f3f46]"}
            px-4 py-2 mr-2 rounded-md cursor-pointer
          `}
            onClick={() => setSelected(null)}>
            All
          </button>
          {categories.map(category => (
            <div key={category.id} className="flex items-center shrink-0">

              <button
                className={`
                ${selected === category.id ? "bg-[#0d9488] text-white" : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#3f3f46]"}
                px-4 py-2 rounded-md cursor-pointer text-nowrap
              `}
                type="button"
                onClick={() => setSelected(category.id)}
              >
                {category.name}
              </button>

              <button
                onClick={() => {
                  setSelectedCategory(category);
                  categoryDialogRef.current?.showModal()
                }}
                type="button"
                className="cursor-pointer"
                aria-label={`Manage ${category.name} category`}
              >
                ⋮
              </button>
            </div>
          ))}

          <ManageCategory
            setSelected={setSelected}
            selectedCategory={selectedCategory}
            categoryDialogRef={categoryDialogRef}
          />

        </div>
        <div>
          {message ? (
            <p className="mt-8 py-8 text-center text-sm text-[#71717a]">{message}</p>
          ) : (
            <div className="mt-5 border border-[#e4e4e7] bg-white ">
              <FileOptions
                selectedFile={selectedFile}
                setSelectedFile={setSelectedFile}
                fileOptionRef={fileOptionRef}
                editFileRef={editFileRef}
              />

              <EditFile
                selectedFile={selectedFile}
                setSelectedFile={setSelectedFile}
                editFileRef={editFileRef}
                categories={categories}
              />

              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e4e4e7] text-[#71717a]">
                    <th className="text-left px-3 py-4 ">Name</th>
                    <th className="text-left px-3 py-4 hidden sm:table-cell">Size</th>
                    <th className="text-left px-3 py-4 hidden sm:table-cell">Type</th>
                    <th className="text-left px-3 py-4 hidden sm:table-cell">Uploaded</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleFiles.map(file => {
                    const appearance = getFileAppearance(file.extension)
                    return (
                      <tr
                        key={file.id}
                        className="border-b border-[#e4e4e7] hover:bg-[#f4f4f5]" >
                        <td className="px-4 py-4">
                          <button
                            className="text-left w-full cursor-pointer"
                            onClick={() => {
                              setSelectedFile(file)
                              fileOptionRef.current?.showModal()
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`${appearance.background} p-2 rounded-md`}>{appearance.icon}</span>
                              <div className="flex flex-col">
                                <span title={file.name} className="max-w-45 sm:max-w-70 lg:max-w-90 truncate">{file.name}</span>
                                {file.description && (
                                  <p title={file.description} className="max-w-45 sm:max-w-70 lg:max-w-90 text-sm text-[#6a7282] truncate">
                                    {file.description}
                                  </p>
                                )}
                                <p className="sm:hidden text-xs text-[#71717a]">
                                  {file.extension.slice(1).toUpperCase()} · {formatFileSize(file.size)} · {formatUploadDate(file.uploadedAt)}
                                </p>
                              </div>
                            </div>
                          </button>
                        </td>
                        <td className="px-3 py-4 text-[#71717a] hidden sm:table-cell">{formatFileSize(file.size)}</td>
                        <td className="px-3 py-4 hidden sm:table-cell">
                          <span className="text-[#3f3f46] text-xs bg-[#e4e4e7] px-2 py-1 rounded-md">
                            {file.extension.slice(1).toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 py-4 text-[#71717a] hidden sm:table-cell">{formatUploadDate(file.uploadedAt)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
