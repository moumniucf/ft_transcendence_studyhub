"use client";
import { Card, CardHeader, CardContent } from '../components/ui/card'
import { Badge } from '../components/ui/badge';
import JoinLeave from '@/components/joinLeave'
import { Globe } from 'lucide-react';
import { Users, Clock } from 'lucide-react'
import { useState } from 'react';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import DeleteRoomDialog from './DeleteRoom';
import { useRouter } from 'next/navigation';

export default function RoomCard({ room }: any) {
    const isJoined = room.members.length > 0;
    const route = useRouter();
    return (
        <>
            <Card className={`w-full max-w-sm rounded-2xl justify-self-center p-5 space-y-5 hover:text-indigo-600 ${isJoined ? "cursor-pointer" : "cursor-not-allowed"}`} onClick={() => isJoined && route.push(`/rooms/${room.id}`)}>
                <CardHeader className="justify-between flex flex-row items-center gap-2 p-0 font-bold">
                    <div className="flex items-center gap-2">
                        <Globe className="h-5 w-5 text-gray-500 shrink-0" />
                        {room.name}
                    </div>
                    {isJoined ? (<Badge className="rounded-full h-5.25 w-25 border-[#C6D2FF] bg-[#EEF2FF] text-[#4F39F6]">Joined</Badge>) : ""}
                </CardHeader>
                <CardContent className="p-0">
                    <span className="inline-block rounded-full border border-indigo-200/70 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
                        {room.category}
                    </span>
                </CardContent>
                <CardContent className="p-0 text-gray-500 line-clamp-2"> {room.description} </CardContent>
                <div className="flex items-center gap-3 text-xs font-normal text-gray-400">
                    <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-gray-400" strokeWidth={1.5} />
                        {/* <span>{room.members} / {room.maxMembers}</span> */}
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-gray-400" strokeWidth={1.5} />
                        <span>{room.time}</span>
                    </div>
                </div>
                <div className="flex justify-center">
                    <hr className="border-gray-200 w-full " />
                </div>
                <div className="flex flex-col items-center gap-2">
                    <JoinLeave room={room} />
                    <DeleteRoomDialog room={room} />
                </div>
            </Card>
        </>
    );
}
