"use client"

import React, { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { SocketContext, SocketStatus } from "../contexts/socket-context";
import { socket } from "@/lib/socket/socket";
import { API } from "@/lib/getAPI";
import { Message } from "@/lib/types";


export default function SocketProvider({children}: {children: React.ReactNode})
{
    const router = useRouter();
    const [status, setStatus] = useState<SocketStatus>("connecting");

    useEffect(() => {
        socket.connect();
        
        const handleConnection =  () => {

            setStatus('connected');
            console.log("🟢 Client Connected");
        };

        const handleDisconnection = async (reason: string) => {
            
            console.log("🔴 Client Disconnected, reason:", reason);
            setStatus('disconnected');

        }

        const handleConnectError = (err: Error) => {
            setStatus('error');
            console.error("❌ Socket Error: ", err.message);
            router.push('/logout');
        };

        socket.on('connect', handleConnection);
        socket.on('disconnect', handleDisconnection);
        socket.on('connect_error', handleConnectError);

        return (() => {
            socket.disconnect();
            socket.off('connect', handleConnection);
            socket.off('disconnect', handleDisconnection);
            socket.off('connect_error', handleConnectError);
        });
    }, []);

    return (<SocketContext.Provider value={{status, socket}}>
        {children}
    </SocketContext.Provider>);
}