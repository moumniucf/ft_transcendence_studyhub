"use client";

import { useContext, useEffect, useLayoutEffect, useRef } from "react";
import { MessageDto } from "./types.chat";
import { CurrentUserContext } from "@/lib/auth-provider";
import "./RoomChat.css";
import { formatMessageTime } from "./HelperFunction";

function OwnMsg({ message }: { message: MessageDto }) {
    return (
        <div className="message-wrapper own ">

            <div className="message-bubble">
                {message.text}
            </div>
             <span className="p-2 text-xs text-gray-500 shrink-0">
                {formatMessageTime(message?.createdAt)}
            </span>

        </div>
    );
}

function OtherMsg({ message }: { message: MessageDto }) {
    return (
        <div className="message-wrapper other">
            <div className="message-bubble">
                {message.text}
            </div>
           <span className="p-2 text-xs text-gray-500 shrink-0">
                {formatMessageTime(message?.createdAt)}
            </span>
        </div>
    );
}

export function ChatWindow({
    chatMessage, getData, setGetData
}: {
    chatMessage: MessageDto[], getData: boolean, setGetData: React.Dispatch<React.SetStateAction<boolean>>
}) {
    const user = useContext(CurrentUserContext);


    const BottomRef = useRef<HTMLDivElement>(null);
    const ScrollRef = useRef<HTMLDivElement>(null);
    const prevScrollHeightRef = useRef<number | null>(null);
    const prevScrollTopRef = useRef<number>(0);
    const shouldScrollBottomRef = useRef<boolean>(true);
    



    useLayoutEffect(() => {

        const element = ScrollRef.current;

        if (!element) return;

        if (prevScrollHeightRef.current !== null)
        {
            const difference =
                element.scrollHeight - prevScrollHeightRef.current;

            element.scrollTop =
                prevScrollTopRef.current + difference;

            prevScrollHeightRef.current = null;
            return ;
        }
        else if (shouldScrollBottomRef.current) {
            BottomRef.current?.scrollIntoView({
                block: "end"
            });
        }

    }, [chatMessage]);


    function handleScroll() {
        const element = ScrollRef.current;

        if (!element) return;

        const distanceFromBottom =
            element.scrollHeight -
            element.scrollTop -
            element.clientHeight;

        shouldScrollBottomRef.current =
            distanceFromBottom <= 100;

        if (!getData && element.scrollTop < 20) {
            prevScrollHeightRef.current = element.scrollHeight;
            prevScrollTopRef.current = element.scrollTop;

            setGetData(true);
        }
    }

    if (!user)
        return null;


    return (
            <div className="flex flex-col flex-1 p-4 gap-3 overflow-y-auto min-w-0  min-h-0 " ref={ScrollRef} onScroll={handleScroll}>

                {chatMessage.map(message =>
                    message.sender.id === user.id
                        ? <OwnMsg
                            key={message.id}
                            message={message}
                          />
                        : <OtherMsg
                            key={message.id}
                            message={message}
                          />
                )}
            <div ref={BottomRef} />

            </div>
    );
}