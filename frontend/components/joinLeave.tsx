"use client";
import { Button } from '../@/components/ui/button'
import { useState } from 'react';

export default function JoinLeave(){
    const[isJoined, setJoined] = useState(false);
    console.log(isJoined);
    return (
    <>
    {isJoined ? (<Button onClick={() => setJoined(false)} className="border-gray-500 hover:border-red-500 hover:text-red-500" > LEAVE </Button>) 
    : 
    (<Button onClick={() => setJoined(true)} className="bg-indigo-500 hover:bg-indigo-600 text-white"> JOIN </Button>)}
    </>)
}