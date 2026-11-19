
import { API } from "@/lib/getAPI";
import FilesBrowser from "./FilesBrowser";
import type { FilesResources, Category } from "./utils";
import { formatFileSize } from "./utils";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import CreateCategorty from "./CreateCategorty";

function getTotal(files: FilesResources[]) {
  let total = 0;
  for (const file of files) {
    total += file.size ?? 0;
  }
  return total;
}

export default async function Files() {

  let res;
  let categoryRes;
  try {
      res = await API<FilesResources[]>('files', 'GET');
      categoryRes = await API<Category[]>('categories', "GET")
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res.ok)
    return <ErrorPage />

  if (!categoryRes.ok)
    return <ErrorPage />


  const categories = categoryRes.data;
  const files = res.data;
  const fileCount = files.length;
  const totalSize = getTotal(files);
  const isFileEmpty = files.length === 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Files</h1>
          <p className="text-sm text-[#71717a]">
            {fileCount} files | {formatFileSize(totalSize)} total
          </p>
        </div>
      <button className="bg-[#0d9488] hover:bg-[#0f766e] text-white py-2 px-4 border-0 rounded-md cursor-pointer">
        Upload
      </button>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-between mb-3">
        <input
          className="bg-white my-6 outline-none w-full max-w-100 border border-[#d4d4d8] py-2.5 px-3 rounded-md"
          type="search"
          placeholder="Search files..."
        />
        <CreateCategorty />
      </div>
      <div>
        <FilesBrowser files={files} categories={categories} />
      </div>
    </div>
  );
}
