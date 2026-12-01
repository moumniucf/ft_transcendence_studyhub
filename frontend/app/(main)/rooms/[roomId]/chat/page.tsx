import { Chat } from "@/components/chat/chat";

export default function PageChat({chatId}: {chatId: string}) {
  return (
        <div className="flex-1 min-w-0 min-h-0">
          <Chat
            key={chatId ?? "empty"}
            chatId={chatId}
            friendName={''}
            friendId={''}
          />
      </div>
  );
}
