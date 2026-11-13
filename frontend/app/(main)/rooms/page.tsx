import Header from "@/components/header";
import CreatRoom from "@/components/creatRoom";
import RoomCard from '@/components/roomsCard'

//className="flex w-full items-start justify-between p-6"

const room = [
  {
    id: 1,
    name: "Algorithms Study Group",
    category: "Computer Science",
    description: "...",
    members: 12,
    maxMembers: 20,
    time: "5 min ago",
  },
  {
    id: 2,
    name: "React Beginners",
    category: "Web Development",
    description: "...",
    members: 8,
    maxMembers: 15,
    time: "10 min ago",
  },
  {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
    {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
    {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
    {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
    {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "teyusgdihsdjvljsdkvlsdv",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
  {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
    {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
    {
    id: 3,
    name: "Physics Revision",
    category: "Physics",
    description: "...",
    members: 5,
    maxMembers: 10,
    time: "1 hour ago",
  },
];

export default function Rooms() {
  return (
    <main className="flex flex-col">
      {/* <Header label="Rooms" /> */}
      <div className="flex justify-end">
        <CreatRoom />
      </div>
      <hr className="border-gray-200 w-424 p-3"/>
      <div className="m-8 w-full max-w-6xl mx-auto grid grid-cols-3 gap-5">
        {room.map((room) => (
          <RoomCard 
            key={room.id} 
            room={room} 
          />
        ))}
      </div>
    </main>
  );
}