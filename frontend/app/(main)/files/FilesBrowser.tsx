"use client"

import { useState } from "react"
import { formatFileSize, formatUploadDate } from "./utils"
import type { Category, FilesResources } from "./utils";
import { FaRegFilePdf } from "react-icons/fa";
import { LuFileText, LuImage, LuVideo, LuCodeXml } from "react-icons/lu"

type fileCategory = {
  files: FilesResources[];
  categories: Category[];
}

function getFileAppearance(extension: string) {
  if (extension === '.pdf')
    return {
      icon: <FaRegFilePdf size={20} color="#f63b3b"/>,
      background: "bg-[#fff1f1]"
  }
  if (extension === '.png' || extension === '.jpg' || extension === '.jpeg' || extension === '.webp')
    return {
      icon: <LuImage size={20} color="#8b5cf6"/>,
      background: "bg-[#f5f3ff]"
  }
  if (extension === '.mp4' || extension === '.webm')
    return {
      icon: <LuVideo size={20} color="#2563eb"/>,
      background: "bg-[#eff6ff]"
  }
  if (extension === '.c' || extension === '.h' || extension === '.cpp' || extension === '.hpp'
    || extension === '.ts' || extension === '.js' || extension === '.py')
    return {
      icon: <LuCodeXml size={20} color="#10b981"/>,
      background: "bg-[#ecfdf5]"
  }
  //? extension: '.txt' || '.md'
  return {
      icon: <LuFileText size={20} color="#10b981"/>,
      background: "bg-[#eff6ff]"
  }
}


export default function FilesBrowser({ files, categories }: fileCategory) {
  const [selected, setSelected] = useState<number | null>(null)
  const filteredFiles =
    selected === null
    ? files
    : files.filter((file) => file.categoryId === selected)
  const isCategoryEmpty = filteredFiles.length === 0;
  const isFilesEmpty = files.length === 0;
  let message = null;
  if (isFilesEmpty)
    message = "You haven't uploaded any files yet."
  else if (isCategoryEmpty)
    message = "No files in this category."

  return (
		<div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button
          className={`
            ${selected === null ? "bg-[#0d9488] text-white" : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#3f3f46]"}
            px-4 py-2 rounded-md cursor-pointer
          `}
         onClick={() => setSelected(null)}>
          All
        </button>
        {categories.map(category => (
          <button
              className={`
                ${selected === category.id ? "bg-[#0d9488] text-white" : "bg-[#f4f4f5] hover:bg-[#e4e4e7] text-[#3f3f46]"}
                px-4 py-2 rounded-md cursor-pointer text-nowrap
              `}
              key={category.id}
              type="button"
              onClick={() => setSelected(category.id)}>
                {category.name}
            </button>
        ))}
      </div>
      <div>
        {message ? (
          <p className="mt-8 py-8 text-center text-sm text-[#71717a]">{message}</p>
        ) : (
          <div className="mt-5 border border-[#e4e4e7] bg-white ">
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
              {filteredFiles.map(file => {
                const appearance = getFileAppearance(file.extension)
                return (
                  <tr
                    key={file.id}
                    className="border-b border-[#e4e4e7] hover:bg-[#f4f4f5]" >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`${appearance.background} p-2 rounded-md`}>{appearance.icon}</span>
                        <div className="flex flex-col">
                          <span className="max-w-45 sm:max-w-70 lg:max-w-90 truncate">{file.name}</span>
                          <p className="sm:hidden text-xs text-[#71717a]">
                            {file.extension.slice(1).toUpperCase()} · {formatFileSize(file.size)} · {formatUploadDate(file.uploadedAt)}
                          </p>
                        </div>
                      </div>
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
	)
}
