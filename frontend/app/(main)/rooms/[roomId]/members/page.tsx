import ErrorPage from "@/components/error-page";
import { Picture } from "@/components/Picture";
import { API } from "@/lib/getAPI";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import Link from "next/link";

type Member = {
  id: string;
  fullname: string;
  username: string;
  email: string;
  avatar: string;
};

export type Members = {
  ownerId: string,
  members: Member[]
}

export default async function Members({ params }: { params: Promise<{ roomId: string }> }) {

  const { roomId } = await params;
  let res;

  try {
    res = await API<Members>(`rooms/${roomId}/members`, "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res.ok)
    return <ErrorPage />

  return (
    <>
      <div className="">

      </div>
      <div className="w-full max-w-5xl m-auto flex flex-col gap-4">
        <h2 className="text-sm font-semibold text-gray-900">
          Members <span className="text-gray-400 font-normal">({res.data.members.length})</span>
        </h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {res.data.members.map((user) => {
            const isOwner = user.id === res.data.ownerId;

            return (
              <Link href={`/profile/${user.username}`}
                key={user.id}
                className={`
                  flex items-center gap-3 bg-white
                  border rounded-xl p-4
                  ${isOwner ? "border-indigo-300" : "border-gray-200 hover:border-indigo-200"}
                  `}
              >
                <Picture path={user.avatar} shadow={false} size="size-10"/>
                <div className="flex-1 flex flex-col">
                  <h1 className="text-base font-semibold text-gray-900">{user.fullname}</h1>
                  <span className="text-xs text-gray-500">{user.email}</span>
                </div>
                {isOwner && <span className="bg-red-100 rounded-md px-1.5 py-1 text-xs font-semibold text-red-500 border border-red-200">owner</span>}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  )
}