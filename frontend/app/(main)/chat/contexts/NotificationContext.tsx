import { createContext } from "react";

export interface UnreadUpdatePayload {
    chatId: string;
    chatType: 'DIRECT' | 'ROOM';
    unreadCount: number;
}

export interface NotificationContextType {
    notifications: Map<string, UnreadUpdatePayload>;
    totalDirectUnread: number;
}

export const NotificationContext = createContext<NotificationContextType | null>(null);