"use client";
import { Card, CardHeader, CardContent} from '../components/ui/card'
import { Badge } from '../components/ui/badge';
import JoinLeave  from '@/components/joinLeave'
import { Globe } from 'lucide-react';
import { Users , Clock } from 'lucide-react'
import { useState } from 'react';
import {Button} from '../@/components/ui/button';
import { API } from '@/lib/getAPI';
import { redirect, useRouter } from 'next/navigation';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import Link from 'next/link';
import { ErrorToaster, SuccessToaster } from './Toasts';
import DeleteRoomDialog from './DeleteRoom';


export default function RoomCard({room}:any) {
    const [isJoined, setJoined] = useState(false);
    const router = useRouter();
    // async function deleteroom(e: React.MouseEvent<HTMLButtonElement>){
    //     e.stopPropagation();
    //     try
    //     {
    //         let response = await API<any>(`rooms/${room.id}`, "DELETE");
    //         if (!response.ok)
    //         {
    //             ErrorToaster("Oops! Something went wrong");
    //             router.refresh();
    //             return;
    //         }
    //         else
    //         {
    //             router.refresh();
    //             SuccessToaster("Room Deleted Successfully");
            
    //         }
    //     }
    //     catch(error)
    //     {
    //         if (isRedirectError(error)) throw error;
    //         ErrorToaster("Oops! Something went wrong");
    //     }
    // }
    return (
    <>
    <Card className="w-[357.3px] rounded-2xl justify-self-center p-2 space-y-5 hover:text-indigo-600" onClick={()  => (redirect(`rooms/${room.id}`))}>
    <CardHeader className="justify-between flex flex-row items-center gap-2 p-0 font-bold">
        <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-gray-500 shrink-0" />
            {room.name}
        </div>
        {isJoined ? (<Badge className="rounded-full h-5.25 w-25 border-[#C6D2FF] bg-[#EEF2FF] text-[#4F39F6]">Joined</Badge>) : ""}
    </CardHeader>
        <CardContent className="text-gray-500"> {room.category} </CardContent>
        <CardContent className="text-gray-500 wrap-anywhere"> {room.description} </CardContent>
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
        <Link href={`rooms/${room.id}`}> join room </Link>
        <JoinLeave  Cjoin={isJoined} Csetjoin={setJoined}/>
        <div className="flex justify-center">
            {/* <Button onClick={deleteroom}className="w-full max-w-xs rounded-xl border border-red-500 bg-white px-6 py-2 font-medium text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-lg">
                Delete Room
            </Button> */}
            <DeleteRoomDialog room={room} />
        </div>
    </Card>
    </>
    );
}
