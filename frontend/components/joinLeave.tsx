"use client";
import { Button } from '../@/components/ui/button'
import { API } from '@/lib/getAPI';
import { ErrorToaster, SuccessToaster } from './Toasts';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { useRouter } from 'next/navigation';

export default function JoinLeave({ room }: any) {
    const isJoined = room.members.length > 0;
    const route = useRouter();

    async function JoinRoom(e: React.MouseEvent<HTMLButtonElement>) {
        const action = isJoined ? "leave" : "join";
        const message = isJoined ? "Room Left Successfully" : "Room Joined Successfully";
        e.stopPropagation();
        try {
            let response = await API<any>(`rooms/${room.id}/${action}`, "POST");
            if (!response.ok) {
                if (response.error.code == "ROOM_IS_FULL") {
                    ErrorToaster("Oops! Room is Full");
                    return;
                }
                ErrorToaster("Oops! Something went wrong");
                return;
            }
            else {
                SuccessToaster(message);
                route.refresh();
                return;

            }
        }
        catch (error) {
            if (isRedirectError(error)) throw error;
            ErrorToaster("Oops! Something went wrong");
            return;
        }
    }
    return (
        <div className="flex justify-center w-full">
            {isJoined ? 
            (<Button onClick={JoinRoom} className="w-full h-9 cursor-pointer border-indigo-500 hover:border-red-500 text-gray-500 hover:text-red-600"> Leave room </Button>)
                :
            (<Button onClick={JoinRoom} className="w-full h-9 cursor-pointer bg-indigo-500 hover:bg-indigo-600 text-white"> Join room </Button>)}
        </div>
    )
}

