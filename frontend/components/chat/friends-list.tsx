"use client";

import { useFriends } from "@/hooks/use-friends";
import { FriendItem } from "./friends-item";
import { UserInfoSearch } from "@/lib/types";
import { useEffect } from "react";
import { CHAT_EVENTS, MessageResponse, SimpleMessageDto } from "./types.chat";
import { useSocket } from "@/hooks/use-socket";
import { sorMap } from "./HelperFunction";

interface FriendsListProps {
    onSelect: (friend: UserInfoSearch) => void;
}

export function FriendsList({ onSelect }: FriendsListProps) {
    const { friends, setFriends} = useFriends();
    const socket = useSocket();


    useEffect(() => {

        const handleStatusUpdate = (res: {userId: string, status: boolean}) => {
            setFriends(prev => {
                const friend = prev.get(res.userId);

                if (!friend) return prev;

                const update = new Map(prev);
                update.set(res.userId, {
                    ...friend,
                    status: res.status,
                });

                return update;
            })
        };

        const updateLastMessage = (message: MessageResponse) =>
        {
            if (message.status !== 'sent')
                return ;

            if (message.savedMessage.sender.id !== undefined)
            {
                setFriends(prev => {
                    const friend = prev.get(message.savedMessage.sender.id);

                    if (!friend)
                        return prev;

                    const update = new Map(prev);
    
                    const massege: SimpleMessageDto = {
                        id: message.savedMessage.id,
                        text: message.savedMessage.text,
                        chatId: message.savedMessage.chatId,
                        createdAt: message.savedMessage.createdAt,
                        senderId: message.savedMessage.sender.id,
                    };
    
                    if (!friend)
                        return prev;
                    update.set(message.savedMessage.sender.id, {
                        ...friend,
                        lastMessage: massege,
                    });
                    
                    

                    return update;
                });
            }
        }
        

        socket.socket.on(CHAT_EVENTS.PRESENCE_UPDATE, handleStatusUpdate);

        socket.socket.on(CHAT_EVENTS.CHAT_MESSAGE, updateLastMessage);
            

        return () => {
            socket.socket.off(CHAT_EVENTS.PRESENCE_UPDATE, handleStatusUpdate);
            socket.socket.off(CHAT_EVENTS.CHAT_MESSAGE, updateLastMessage);
        };

    }, [socket.socket, setFriends]);

    return (
        <div className="flex flex-col h-full gap-2 w-full shrink-0 min-h-0 overflow-y-auto">
            {sorMap(friends).map((friend) => (
                <FriendItem
                    key={friend.id}
                    friend={friend}
                    lastMessage={
                        friend.lastMessage
                            ? friend.lastMessage.text
                            : "No messages yet"
                    }
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
}