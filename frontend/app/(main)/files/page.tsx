
import { API } from "@/lib/getAPI";
import FilesBrowser from "./FilesBrowser";
import type { FilesResources, Category } from "./utils";
import { formatFileSize } from "./utils";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import { UploadFile } from "./UploadFile";
// import { Toaster } from "sonner";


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

  if (!res.ok){
    return <ErrorPage />
  }
  if (!categoryRes.ok){
    return <ErrorPage />
  }


  const categories = categoryRes.data;
  const files = res.data;
  const fileCount = files.length;
  const totalSize = getTotal(files);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Files</h1>
          <p className="text-sm text-[#71717a]">
            {fileCount} files | {formatFileSize(totalSize)} total
          </p>
        </div>
      {/* <Toaster
        id="fileSuccess"
        position="bottom-right"
        richColors
        duration={4000}
      /> */}
      <UploadFile categories={categories} />
      </div>
      <FilesBrowser files={files} categories={categories} />
    </div>
  );
}
