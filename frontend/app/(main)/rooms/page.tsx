// import Header from "@/components/header";
// import CreatRoom from "@/components/creatRoom";
// import RoomCard from '@/components/roomsCard'

// //className="flex w-full items-start justify-between p-6"

// const room = [
//   {
//     id: 1,
//     name: "Algorithms Study Group",
//     category: "Computer Science",
//     description: "...",
//     members: 12,
//     maxMembers: 20,
//     time: "5 min ago",
//   },
//   {
//     id: 2,
//     name: "React Beginners",
//     category: "Web Development",
//     description: "...",
//     members: 8,
//     maxMembers: 15,
//     time: "10 min ago",
//   },
//   {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//     {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//     {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//     {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//     {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "teyusgdihsdjvljsdkvlsdv",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//   {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//     {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
//     {
//     id: 3,
//     name: "Physics Revision",
//     category: "Physics",
//     description: "...",
//     members: 5,
//     maxMembers: 10,
//     time: "1 hour ago",
//   },
// ];

// export default function Rooms() {
//   return (
//     <main className="flex flex-col">
//       {/* <Header label="Rooms" /> */}
//       <div className="flex justify-end">
//         <CreatRoom />
//       </div>
//       <hr className="border-gray-200 w-424 p-3"/>
//       <div className="m-8 w-full max-w-6xl mx-auto grid grid-cols-3 gap-5">
//         {room.map((room) => (
//           <RoomCard 
//             key={room.id} 
//             room={room} 
//           />
//         ))}
//       </div>
//     </main>
//   );
// }

import CreatRoom from "@/components/creatRoom";
import RoomCard from "@/components/roomsCard";

const rooms = [
  { id: 1, name: "Algorithms Study Group", category: "Computer Science", description: "...", members: 12, maxMembers: 20, time: "5 min ago" },
  { id: 2, name: "React Beginners", category: "Web Development", description: "...", members: 8, maxMembers: 15, time: "10 min ago" },
  { id: 3, name: "Physics Revision", category: "Physics", description: "...", members: 5, maxMembers: 10, time: "1 hour ago" },
  { id: 4, name: "Physics Revision", category: "Physics", description: "...", members: 5, maxMembers: 10, time: "1 hour ago" },
  { id: 5, name: "Physics Revision", category: "Physics", description: "...", members: 5, maxMembers: 10, time: "1 hour ago" },
  { id: 6, name: "Physics Revision", category: "Physics", description: "...", members: 5, maxMembers: 10, time: "1 hour ago" },
];
export default function Rooms() {
  // const rooms = await fetch("https://localhost:8443/api/rooms", {
  //   method: "Get",
  // });
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">Rooms</h1>
        </div>
        <CreatRoom />
      </div>

      <hr className="border-zinc-200" />

      {/* Rooms grid */}
      <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 lg:gap-6">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </section>

      {/* Empty state */}
      {rooms.length === 0 && (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center">
          <p className="text-lg font-semibold text-zinc-900">No rooms yet</p>
          <p className="text-sm text-zinc-500">Create the first room to get started.</p>
        </div>
      )}
    </main>
  );
}