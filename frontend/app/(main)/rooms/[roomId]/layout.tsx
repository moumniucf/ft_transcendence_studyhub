import ErrorPage from "@/components/error-page";
import RoomLayout from "@/components/room-layout";
import { API } from "@/lib/getAPI";
import { CurrentRoomProvider, type Room } from "@/lib/room-provider";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { connection } from "next/server";

export default async function Room({
  children,
  params
}: {
  children: React.ReactNode,
  params: Promise<{ roomId: string }>
}) {
  await connection();

  const { roomId } = await params;
  let res;

  try {
    res = await API<Room>(`rooms/${roomId}`, "GET");
  }
  catch (error) {
    if (isRedirectError(error)) throw error;
    return <ErrorPage />
  }

  if (!res.ok)
    return <ErrorPage />

  return (
    <CurrentRoomProvider room={res.data}>
      <RoomLayout>
        {children}
      </RoomLayout>
    </CurrentRoomProvider>
  );
}
