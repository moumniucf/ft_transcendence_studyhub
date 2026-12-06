import { io, Socket } from 'socket.io-client' 

// const SOCKET_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:8443';

export const socket = io({
    transports: ['polling', 'websocket'],
    autoConnect: false,
    withCredentials: true,

    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 10000,
});

