// "use client";
import { useRouter } from 'next/router';
import { Button } from '../@/components/ui/button'
import { API } from '@/lib/getAPI';
import { ErrorToaster, SuccessToaster } from './Toasts';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

export default function JoinLeave({ Cjoin, Csetjoin, room }: any) {
    async function JoinRoom(e: React.MouseEvent<HTMLButtonElement>) {
        const action = Cjoin ? "Leave" : "Join";
        const message = Cjoin ? "Room Lefted Successfully" : "Room Joined Successfully";
        e.stopPropagation();
        try {
            let response = await API<any>(`rooms/${room.id}/${action}`, "POST");
            if (!response.ok) {
                ErrorToaster("Oops! Something went wrong");
                return;
            }
            else {
                console.log(response);
                Csetjoin(!Cjoin);
                SuccessToaster(message);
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
        <div className="flex justify-center">
            {Cjoin ? (<Button onClick={JoinRoom} className="cursor-grab w-80 h-9 border-gray-500 hover:border-red-500 text-gray-500 hover:text-red-600"> Leave room </Button>)
                :
                (<Button onClick={JoinRoom} className="w-80 h-9 bg-indigo-500 hover:bg-indigo-600 text-white"> Join room </Button>)}
        </div>
    )
}

