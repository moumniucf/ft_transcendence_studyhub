'use client';

import { useContext, useState } from "react";
import { NotificationContext, UnreadUpdatePayload } from "../contexts/NotificationContext";


export function NotificationProvider({children}: {children: React.ReactNode})
{
    const [notifications, setNotifications] = useState<Map<string, UnreadUpdatePayload>>(new Map());


    const contextNotification = useContext(NotificationContext);



}