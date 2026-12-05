import CreatRoom from "@/components/creatRoom";
import ErrorPage from "@/components/error-page";
import { NoResult } from "@/components/NoResult";
import { Pagination } from "@/components/Pagination";
import RoomCard from "@/components/roomsCard";
import { API } from "@/lib/getAPI";
import { ErrorCode, SearchRoomDto } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { redirect } from "next/navigation";
import { LuDoorOpen } from "react-icons/lu";
import { SearchUser } from "../friends/search/AddFriends";

async function Suggestions() {
  let response;

  try {
    //response = await API<any>("rooms", "GET");
    response = await API<SearchRoomDto>(`rooms/suggestions`, "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!response.ok) {
    if (response.error.code === ErrorCode.NOT_FOUND) redirect("/logout")

    return <ErrorPage />
  }


  const { data } = response.data;
  if (!data.length) {
    return (
      <div className="rounded-3xl border border-zinc-300 bg-white p-10 text-center w-full">
        <NoResult
          Icon={LuDoorOpen}
          title="No suggestions available"
          desc="We couldn't find joined room to suggest right now. Try searching or creating for rooms instead"
        />
      </div>
    )
  }
  return (
    <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 lg:gap-6">
      {data.map((room: any) => (
        <RoomCard key={room.id} room={room} />
      ))}
    </section>
  );
}


export default async function Rooms({ searchParams, }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  let { q, page } = await searchParams;
  let pageNum = Math.max(1, Number(page) || 1)
  let items = 6;
  let response;

  try {
    //response = await API<any>("rooms", "GET");
    response = await API<SearchRoomDto>(`rooms/search?q=${q}&page=${pageNum}`, "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!response.ok) {
    if (response.error.code === ErrorCode.NOT_FOUND) redirect("/logout")

    return <ErrorPage />
  }
  //const rooms = response.data || [];
  const { data, total } = response.data;

  if (total && total > (pageNum - 1) * items === false) (redirect(`/rooms?q=${q}&page=1`));

  return (
    <main className="mx-auto flex h-full w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Rooms</h1>
        </div>
        <CreatRoom />
      </div>
      <hr className="border-gray-200" />
      <div className=" w-full h-full flex flex-col justify-between items-center gap-5">
        <div className="w-full flex flex-col justify-center items-center gap-5">
          <SearchUser />
          {q ? (
            data.length > 0 ? (
              <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 lg:gap-6">
                {data.map((room: any) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </section>
            ) : (
              <div className="rounded-3xl border border-zinc-300 bg-white p-10 text-center w-full">
                <NoResult
                  Icon={LuDoorOpen}
                  title="No rooms found"
                  desc="Try a different search"
                />
              </div>
            )
          ) : (
            <Suggestions />
          )}
        </div>
        {q && total ? <Pagination page={pageNum} total={total} items={items} /> : null}
      </div>
    </main>
  );
}