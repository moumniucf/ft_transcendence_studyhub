import Header from "@/components/header";
import CreatRoom from "@/components/creatRoom";
import RoomCard from '../../../components/roomsCard'

//className="flex w-full items-start justify-between p-6"

export default function Rooms() {
  return (
    <main >
      <Header label="Rooms" />
      <div>
        <RoomCard />
      </div>
      <div>
        <CreatRoom />
      </div>
    </main>
  );
}