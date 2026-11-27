"use client"

import React, { useEffect } from "react";
import { useRouter } from 'next/navigation';
import { socket } from './socket';


export default function SocketProvider({children}: {children: React.ReactNode})
{
    const router = useRouter();

    useEffect(() => {
        socket.connect();
        
        const handleConnection = () => {
            console.log("🟢 Client Connected");
        };

        const handleDisconnection = (reason: string) => {
            console.log("🔴 Client Disconnected, reason:", reason);
        }

        const handleConnectError = (err: Error) => {
            console.error("❌ Socket Error: ", err.message);
            // router.push('/logout');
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

    return (<>
        {children}
    </>);
}