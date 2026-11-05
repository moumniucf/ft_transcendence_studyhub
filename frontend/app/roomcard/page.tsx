import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/card'
import { Button } from '../../@/components/ui/button';
import {Separator} from '../../components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import JoinLeave  from '@/components/joinLeave'
// import { useState } from 'react';


const rooms = [
  {
    id: 1,
    name: "Algorithms Study Group",
    category: "Computer Science",
    description: "Daily sessions...",
    members: 12,
    maxMembers: 20,
  },
];

export default function RoomCard() {
    // const [isJoined, setJoined] = useState(false);
    return (
    <>
    <Card className=" w-[357.3px] h-[241.5px] flex-col justify-self-center">
        <CardHeader className="font-bold "> {rooms.at(0).name} </CardHeader>
        <CardContent className="text-gray-500"> {rooms.at(0).category} </CardContent>
        <CardContent className="text-gray-500"> {rooms.at(0).description} </CardContent>
        <Separator orientation="horizontal" className="my-4 bg-red-800"/>
        {/* <CardFooter> </CardFooter> */}
        <JoinLeave/>
    </Card>
    </>);
}