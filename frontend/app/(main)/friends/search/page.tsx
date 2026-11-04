import { API } from "@/app/api";
import { AddFriendCard, SearchUser } from "./AddFriends";
import { Pagination } from "@/components/Pagination";
import { redirect } from "next/navigation";
import { ApiError, ErrorCode, SearchDto, TotalDto } from "@/lib/types";
import { isRedirectError } from "next/dist/client/components/redirect-error";

//export type DataUser = {
//  id: string;
//  username: string;
//  avatar: string;
//};

async function Users({ query, page, total }: { query?: string; page: number, total: number }) {
  if (!query) return (<div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">Try searching for users</div>);

  const res = await API<{ data: SearchDto[] }>(`users?q=${query}&page=${page}`, "GET");

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

    throw new Error("Oops! Something went wrong")
  }

  const { data } = res.data;
  //console.log("data: ", data)

  if (total && total > (page - 1) * 12 === false) (redirect(`/friends/search?q=${query}&page=1`)); //! redirect throw

  if (!data.length) return (<div className="max-md:text-[20px] h-50 flex justify-center items-center text-[#8d9ab3] text-3xl text-center">There are no users whose names contain '{query}'</div>);

  return (
    <ul className="py-3 w-full grid justify-items-center grid-cols-2 max-lg:grid-cols-1 gap-x-3 gap-y-5">
      {data.map((item) => (
        <AddFriendCard item={item} key={item.id} />
      ))}
    </ul>
  );
}

export default async function Search({ searchParams, }: { searchParams: Promise<{ q?: string; page?: string }>; }) {
  let { q, page } = await searchParams;
  let pageNum = Math.max(1, Number(page) || 1);
  const res = await API<TotalDto>(`users/number-users?q=${q}`, "GET");

  if (!res.ok) {
    if (res.error.code === ErrorCode.NOT_FOUND) redirect("/logout");

    throw new Error("Oops! Something went wrong")
  }

  const {total} = res.data;
  return (
    <>
      <SearchUser />
      <div className="h-full w-full flex flex-col justify-between items-center">
        <Users query={q} page={pageNum} total={total} />
        {q && total ? <Pagination page={pageNum} total={total} /> : null}
      </div>
    </>
  );
}
