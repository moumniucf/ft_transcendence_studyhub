import type { SearchDto } from "@/lib/types";
import { useState } from "react";


function Chat({ onBack }: {onBack: () => void}) {
    
    return (
        
        <div className="w-full h-full">
            <button className="bg-amber-100 rounded-md p-2 hover:bg-amber-300" onClick={ onBack }>{"<-"}</button>
            <div className="flex font-extrabold items-center justify-center">Page Chat</div>
        </div>
    );
}

export function FriendItem({ friend, lastMessage}: {friend :SearchDto, lastMessage: string})
{
    const [switchToChat, setSwitchToChat] = useState(false);


    const handleClick = () => {
        setSwitchToChat(true);
    }

    return (

        switchToChat ? <Chat onBack={() => { setSwitchToChat(false)}}/> : (<button className="flex w-full items-center gap-3
            rounded-2xl bg-gray-100 p-3 text-left
            transition-colors hover:bg-gray-300" onClick={handleClick}>

            

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                MS
            </span>
            <span className="min-w-0 flex-1 ">
                <span className="mb-1 flex items-center gap-2">
                    <span className="font-extrabold">{friend.username}</span>
                    <span className="font-mono">PM</span>
                </span>
                <span className="block truncate text-sm text-gray-500">{lastMessage}</span>
            </span>
        </button>)
    );
}
