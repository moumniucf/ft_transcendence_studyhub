"use client";
import { Button } from '../@/components/ui/button'
import { useState } from 'react';

export default function JoinLeave(){
    const[isJoined, setJoined] = useState(false);
    console.log(isJoined);
    return (
        <div className="flex justify-center">
            {isJoined ? (<Button onClick={() => setJoined(false)} className="w-80 h-9 border-gray-500 hover:border-red-500 text-gray-500 hover:text-red-600"> Leave room </Button>) 
            : 
            (<Button onClick={() => setJoined(true)} className="w-80 h-9 bg-indigo-500 hover:bg-indigo-600 text-white"> Join room </Button>)}
        </div>
    )
}
