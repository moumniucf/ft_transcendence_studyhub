import { Button } from '@/@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from '../@/components/ui/dialog';
import { API } from '@/lib/getAPI';
import { ErrorToaster, SuccessToaster } from './Toasts';
import { useRouter } from 'next/navigation';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { } from '@base-ui/react';


export default function DeleteRoomDialog({ room }: any) {
    const router = useRouter();
    async function deleteroom(e: React.MouseEvent<HTMLButtonElement>) {
        e.stopPropagation();
        try {
            let response = await API<any>(`rooms/${room.id}`, "DELETE");
            if (!response.ok) {
                if (response.error.code == "NOT_ROOM_OWNER")
                {
                    ErrorToaster("Only the room owner can delete this room");
                    router.refresh();
                    return ;
                }
                else
                {
                    ErrorToaster("Oops! Something went wrong");
                    router.refresh();
                    return;
                }
            }
            else {
                router.refresh();
                SuccessToaster("Room Deleted Successfully");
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
        <>
            <Dialog>
                <DialogTrigger render={<Button onClick={(e: React.MouseEvent<HTMLButtonElement>) => e.stopPropagation()} className="w-full max-w-xs rounded-xl border border-red-500 bg-white px-6 py-2 font-medium text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-lg">Delete Room </Button>} />
                <DialogContent className="bg-red-50 hover:text-red-600">
                    <DialogHeader>
                        <DialogTitle className="font-bold text-gray-800 flex justify-center" >Are you sure ?</DialogTitle>
                    </DialogHeader>
                    <DialogTrigger render={<Button onClick={deleteroom} className="mx-auto w-full max-w-xs rounded-xl border border-red-500 bg-white px-6 py-2 font-medium text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-lg">Delete Room </Button>} />
                </DialogContent>
            </Dialog>
        </>)
}

