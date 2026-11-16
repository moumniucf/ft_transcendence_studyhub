import { API } from "@/app/api";

interface FilesResources {
  id: string;
  name: string;
  size: number | null;
  mimeType: string;
  uploadedAt: string;
  description: string | null;
  categoryId: number | null
}

function formatFileSize(size: number | null) {
  if (size === null)
    return 'unknown';
  else if (size === 0)
    return "0 B"
  else if (size < 1024)
    return `${size} B`;
  else if (size < 1024 * 1024)
    return `${(size / 1024).toFixed(0)} KB`;
  else
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function formatUploadDate(uploadedAt: string) {
  const date = new Date(uploadedAt);
  return date.toLocaleDateString("en-GB");
}

function getTotal(files: FilesResources[]) {
  let total = 0;
  for (const file of files) {
    total += file.size ?? 0;
  }
  return total;
}

export default async function Files() {

  const res = await API<FilesResources[]>('files', 'GET');
  if (!res.ok)
    return (
      <>
        <h1>Failed to load files</h1>
        <p>Please try again later</p>
      </>
  )
  const files = res.data;
  const fileCount = files.length;
  const totalSize = getTotal(files);
  const isEmpty = files.length === 0;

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
      <div>
        <input
          className="my-6 focus:outline-2 focus:outline-offset-1 focus:outline-[#0d9488] w-full max-w-100 border border-[#d4d4d8] py-2.5 px-3 rounded-md"
          type="search"
          placeholder="Search files..."
        />
      </div>
      <div>
        {isEmpty ? (
          <p>You haven't uploaded any files yet.</p>
        ) : (
          <ul>
            {files.map(file => (
              <li key={file.id}>
                <p>{file.name}</p>
                <p>{formatFileSize(file.size)}</p>
                <p>{file.mimeType}</p>
                <p>{formatUploadDate(file.uploadedAt)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
