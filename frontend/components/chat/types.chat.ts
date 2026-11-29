
export interface iMessageItem {
    id: string;
    roomId: string;
    senderId: string;
    senderName: string;
    content: string;
    createdAt?: string;
}

export interface iSocketAck<T = any> {
    status: 'ok' | 'error';
    data?: T;
    message?: string;
}



export interface Member
{
    id: string;
    name: string;
    role: 'Owner' | 'Member';
    status: 'online' | 'away';
    avatar?: string;
}
