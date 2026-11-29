import { useEffect, useRef, useState } from "react";
import { iMessageItem } from "./types.chat";
import { HeaderChatWindow } from "./chat-header";
import { ChatWindow } from "./chat-window";
import { InputChat } from "./chat-input";
import { API } from "@/lib/getAPI";
import { toast } from "sonner";


export function Chat({chatId}: {chatId: string})
{
    const [messages, setMessages] = useState<iMessageItem[]>([]);
    const [hasMore, setHasMore] = useState(true);
    const prevScrollHeightRef = useRef<number | null>(null);
    const isLoadingRef = useRef(false);

    const shouldScrollBottomRef = useRef(false);

    const [text, setText] = useState<string>('');


    useEffect(() => {

        const GetMessages = async () => {
            try {
                const older = await API<iMessageItem[]>(`/chat/history?${chatId}`);
                if (!older.ok)
                {
                    return toast.error("Unable to reach the server. Please try again", {
                    toasterId: "getChat",
                    });
                }
                else
                {
                    setMessages(older.data);
                }
            } catch (error) {
                return 
            }

        }

        GetMessages();

    }, [])


    return (<div>
            <HeaderChatWindow />
            <ChatWindow chatMessage={messages}/>
            <InputChat text={text} setText={setText} setMessages={setMessages}/>
        </div>
    );
}