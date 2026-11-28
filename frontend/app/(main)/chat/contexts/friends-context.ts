'use client';

import type { SearchDto } from "@/lib/types";
import { createContext } from "react";



interface FriendsContextType {
    friends: SearchDto[];
    setFriends: React.Dispatch<React.SetStateAction<SearchDto[]>>;
}

export const FriendsContext = createContext<FriendsContextType | null>(null);

