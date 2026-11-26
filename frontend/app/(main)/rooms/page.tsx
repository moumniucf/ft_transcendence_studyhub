import CreatRoom from "@/components/creatRoom";
import RoomCard from "@/components/roomsCard";
import { API } from "@/lib/getAPI";

export default async function Rooms() {
  const response = await API<any>("rooms", "GET");
  const rooms = response.ok ? response.data : [];
  console.log("---->", rooms);
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">Rooms</h1>
        </div>
        <CreatRoom />
      </div>
      <hr className="border-zinc-200" />
      <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 lg:gap-6">
        {rooms.map((room:any) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </section>

      {/* Empty state */}
      {rooms.length === 0 && (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-zinc-900">No rooms yet</p>
          <p className="text-sm text-zinc-500">Create the first room to get started.</p>
        </div>)}
    </main>
  );
}