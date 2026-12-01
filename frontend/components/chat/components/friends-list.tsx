"use client";

import { useFriends } from "@/hooks/use-friends";
import { API } from "@/lib/getAPI";
import { FriendItem } from "./friends-item";

export function FriendsList() {
    const friends = useFriends().friends.data;

    return (
        <div className="flex flex-col gap-2 w-full">
            {friends.map((friend) => (
                <FriendItem
                    key={friend.id}
                    friend={friend}
                    lastMessage="Hi How Are You??"
                    onSelect={() => {
                        console.log(`Click To Friend ${friend.username}`);
                    }}
                />
            ))}
        </div>
    );
}