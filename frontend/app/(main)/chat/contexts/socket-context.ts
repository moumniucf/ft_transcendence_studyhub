import { createContext } from "react";


export type SocketStatus =
    | "connecting"
    | "connected"
    | "disconnected"
    | "error";

interface SocketContextType {
    status: SocketStatus;
}

export const SocketContext = createContext<SocketContextType | null>(null);

