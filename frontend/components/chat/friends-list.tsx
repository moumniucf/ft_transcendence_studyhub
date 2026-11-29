"use client";

import { useFriends } from "@/hooks/use-friends";
import { API } from "@/lib/getAPI";
import { FriendItem } from "./friends-item";
import { SearchDto } from "@/lib/types";

interface FriendsListProps {
    lastMessage: string;
    onSelect: (friend: SearchDto) => void;
}

export function FriendsList({ lastMessage, onSelect }: FriendsListProps) {
    const { friends } = useFriends();

    return (
        <div className="flex flex-col gap-2 w-full">
            {friends.map((friend) => (
                <FriendItem
                    key={friend.id}
                    friend={friend}
                    lastMessage={lastMessage}
                    onSelect={onSelect}
                />
            ))}
        </div>
    );
}