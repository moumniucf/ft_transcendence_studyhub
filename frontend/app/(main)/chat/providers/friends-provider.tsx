'use client';

import React, { useState } from "react";
import type { SearchDto } from "@/lib/types";
import { FriendsContext } from "../contexts/friends-context";




export function FriendsProvider({ children }: { children: React.ReactNode }) {
    const [friends, setFriends] = useState<SearchDto>({ data: [] });

    return (<FriendsContext.Provider value={{ friends, setFriends }}>
        {children}
    </FriendsContext.Provider>)
}