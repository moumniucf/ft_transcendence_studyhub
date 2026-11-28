import { io, Socket } from 'socket.io-client' 

const SOCKET_URL = 'https://localhost:8443';

export const socket = io(SOCKET_URL, {
    transports: ['polling', 'websocket'],
    autoConnect: false,
    withCredentials: true,
});

