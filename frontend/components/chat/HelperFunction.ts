import { UserInfoSearch } from "@/lib/types";


export function sorMap(map: Map<string, UserInfoSearch>)
{
    const Array = [...map.values()];

    Array.sort((a, b) => {
        
        const dateA = a.lastMessage
            ? new Date(a.lastMessage.createdAt).getTime()
            : 0;

        const dateB = b.lastMessage
            ? new Date(b.lastMessage.createdAt).getTime()
            : 0;

        return dateB - dateA;
    });


    return Array;
}

