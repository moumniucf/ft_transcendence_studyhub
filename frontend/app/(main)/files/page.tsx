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
  const isEmpty = files.length === 0;
  return (
    <>
      <h1 >My Files</h1>
      <br />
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
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
