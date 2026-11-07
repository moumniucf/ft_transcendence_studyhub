import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/card'
import { Button } from '../../@/components/ui/button';
import {Separator} from '../../components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';
import JoinLeave  from '@/components/joinLeave'
import { Globe } from 'lucide-react';
import { Users , Clock } from 'lucide-react'


const rooms = [
  {
    id: 1,
    name: "Algorithms Study Group",
    category: "Computer Science",
    description: "Daily sessions...",
    members: 12,
    maxMembers: 20,
    time: "5 min ago"
  },
];

export default function RoomCard() {
    // const [isJoined, setJoined] = useState(false);
    return (
    <>
    <Card className=" w-[357.3px] h-[241.5px] flex-col justify-self-center hover:text-indigo-600">
    <CardHeader className="flex flex-row items-center gap-2 p-0 font-bold"> 
        <Globe className="h-5 w-5 text-gray-500 shrink-0" />
        {rooms.at(0).name}
        {/* <Badge className="bg-indigo-100 border-indigo-300 font-bold h-5 w-20 text-indigo-600">Joined</Badge> */}
    </CardHeader>
        <CardContent className="text-gray-500"> {rooms.at(0).category} </CardContent>
        <CardContent className="text-gray-500"> {rooms.at(0).description} </CardContent>
        <div className="flex items-center gap-3 text-xs font-normal text-gray-400">
            <div className="flex items-center">
                <Users className="h-4 w-4 text-gray-400" strokeWidth={1.5}/>
                <span>{rooms.at(0).members} / {rooms.at(0).maxMembers}</span> 
            </div>
            <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-gray-400" strokeWidth={1.5}/>
                <span>{rooms.at(0).time}</span>
            </div>
        </div>
        {/* <Separator orientation="horizontal" className="my-4 bg-red-800"/> */}
        <div className="flex justify-center">
            <hr className="text-gray-500 w-85"/>
        </div>
        <JoinLeave/>
    </Card>
    </>
    );
}