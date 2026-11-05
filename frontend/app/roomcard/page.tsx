import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../components/ui/card'
import { Button } from '../../@/components/ui/button';
import {Separator} from '../../components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Badge } from '../../components/ui/badge';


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
    return (
    <>
    <Card className="border-amber-800">
        <CardHeader>
            <CardTitle>
                {rooms.at(0).name}
            </CardTitle>
            <CardContent>
                {rooms.at(0).description}
            </CardContent>
            <CardFooter>
                bbbbbb
            </CardFooter>
            <Avatar>
                <AvatarImage  src="https://github.com/shadcn.png" />
            </Avatar>
        </CardHeader>
    </Card>
    </>);
}