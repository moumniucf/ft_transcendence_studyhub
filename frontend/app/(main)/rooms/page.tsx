import Header from "@/components/header";
import CreatRoom from "@/components/creatRoom";

export default function Rooms() {
  return (
    <main className="flex w-full items-start justify-between p-6">
      <Header label="Rooms" />
      <div>
        <CreatRoom />
      </div>
    </main>
  );
}