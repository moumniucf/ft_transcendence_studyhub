"use client";

import { Card, CardHeader, CardContent} from '../components/ui/card'
// import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import JoinLeave  from '@/components/joinLeave'
import { Globe } from 'lucide-react';
import { Users , Clock } from 'lucide-react'
// import { Picture } from '../../components/Picture'
// import { GetAvatarPath } from '../getAvatarPath';
import { useState } from 'react';


export default function RoomCard({room}) {
    const [isJoined, setJoined] = useState(false);
    console.log("=> ", isJoined);
    return (
    <>
    <Card className="bg-white w-[357.3px] rounded-2xl border-gray-500 justify-self-center p-3 space-y-3 hover:text-indigo-600 ">
    <CardHeader className="justify-between flex flex-row items-center gap-2 p-0 font-bold">
        <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-gray-500 shrink-0" />
            {room.name}
        </div>
        {isJoined ? (<Badge className="rounded-full h-5.25  border-[#C6D2FF] bg-[#EEF2FF] text-[#4F39F6]">Joined</Badge>) : ""}
    </CardHeader>
        <CardContent className="text-gray-500"> {room.category} </CardContent>
        <CardContent className="text-gray-500"> {room.description} </CardContent>
        <div className="flex items-center gap-3 text-xs font-normal text-gray-400">
            {/* <AvatarImage src={GetAvatarPath(Users.name)} /> */}
            <div className="flex items-center">
                <Users className="h-4 w-4 text-gray-400" strokeWidth={1.5}/>
                <span>{room.members} / {room.maxMembers}</span> 
            </div>
            <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gray-400" strokeWidth={1.5}/>
                <span>{room.time}</span>
            </div>
        </div>
        <div className="flex justify-center">
            <hr className="border-gray-200 w-full "/>
        </div>
        <JoinLeave  Cjoin={isJoined} Csetjoin={setJoined}/>
    </Card>
    </>
    );
}
