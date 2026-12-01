'use client';

import type { SearchDto } from "@/lib/types";
import { createContext } from "react";



interface FriendsContextType {
    friends: Map<string, SearchDto>;
    setFriends: React.Dispatch<React.SetStateAction<Map<string, SearchDto>>>;
}

export const FriendsContext = createContext<FriendsContextType | null>(null);

