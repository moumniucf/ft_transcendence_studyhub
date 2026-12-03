import { UnreadUpdatePayload } from "@/app/(main)/chat/contexts/NotificationContext";

interface IUnreadMessages {
    unreadMessages: Map<string, UnreadUpdatePayload>;
}