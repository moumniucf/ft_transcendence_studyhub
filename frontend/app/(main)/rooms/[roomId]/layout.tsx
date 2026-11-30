import RoomLayout from "@/components/room-layout";
import { CurrentRoomProvider, type Room } from "@/lib/room-provider";
import { connection } from "next/server";

export default async function Room({
  children,
  params
}: {
  children: React.ReactNode,
  params: Promise<{ roomId: string }>
}) {
  await connection();

  // let res;

  // try {
  //   res = await API<Room>("users/me", "GET");
  // }
  // catch (error) {
  //   if (isRedirectError(error)) throw error;
  //   return <ErrorPage />
  // }

  // if (!res.ok)
  //   return <ErrorPage />

  // const { roomId } = use(params);
  // const pathname = usePathname()

  const { roomId } = await params;

  const room: Room = {
    id: roomId,
    name: "test room",
    description: "test room for test use context",
    category: "test",
    ownerId: "owner id",
    noteId: "note id",
    chatId: "chat id",
  };

  return (
    <CurrentRoomProvider room={room}>
      <RoomLayout>
        {children}
      </RoomLayout>
    </CurrentRoomProvider>
  );
}
