"use client";
import { Button } from '../@/components/ui/button'

export default function JoinLeave({Cjoin, Csetjoin}:any){
    return (
        <div className="flex justify-center">
            {Cjoin ? (<Button onClick={() => Csetjoin(false)}  className="cursor-grab w-80 h-9 border-gray-500 hover:border-red-500 text-gray-500 hover:text-red-600"> Leave room </Button>) 
            : 
            (<Button onClick={() => Csetjoin(true)} className="w-80 h-9 bg-indigo-500 hover:bg-indigo-600 text-white"> Join room </Button>)}
        </div>
    )
}


    // async function leavRoom(){
    //     console.log("LEAAAAAAV");
    // }