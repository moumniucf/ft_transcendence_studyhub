"use client";

import { useContext, useEffect, useLayoutEffect, useRef } from "react";
import { MessageDto } from "./types.chat";
import { CurrentUserContext } from "@/lib/auth-provider";
import "./RoomChat.css";
import { formatMessageTime } from "./HelperFunction";
import { Picture } from "../Picture";
import { GetAvatarPath } from "@/lib/getAvatarPath";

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
        <div className="flex items-start gap-2 max-w-[85%] shrink-0 self-start">

            <img
                src={GetAvatarPath(message.sender.avatar)}
                alt={message.sender.username}
                className="size-7 rounded-full object-cover shrink-0"
            />

            <div className="flex flex-col items-start gap-1 min-w-0">

                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-gray-700">
                        {message.sender.username}
                    </span>


                </div>

                <div className="bg-gray-100 text-gray-900
                    px-3 py-2 rounded-2xl rounded-tl-sm
                    text-sm whitespace-pre-wrap
                    overflow-wrap:anywhere">

                    {message.text}
                </div>

                    <span className="text-[10px] text-gray-400 ml-1">
                        {formatMessageTime(message.createdAt)}
                    </span>

            </div>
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
            <div className="bg-white flex flex-col flex-1 p-4 gap-3 overflow-y-auto min-w-0  min-h-0 " ref={ScrollRef} onScroll={handleScroll}>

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