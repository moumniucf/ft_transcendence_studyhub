"use client";
import {Button} from '@/components/ui/button';
import {Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger} from '@/components/ui/dialog';
import {Input} from '@/components/ui/input'
import {Select, 
    SelectItem, 
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup} from '@/components/ui/select'
import { useState } from 'react';


const categories = [
    "Computer Science",
    "Mathematics",
    "Chemistry",
    "Physics",
    "Philosophy",
    "Economics",
    "Biology",
    "History",
    "Literature",
    "Other",
];

function CreateRoom()
{

    const[roomName,setRoomName] = useState("");
    const[category,setCategory] = useState("");
    const[description,setDescription] = useState("");
    const[open,setOpen] = useState(false);

    function resetStat(){
        setRoomName("");
        setCategory("");
        setDescription("");
    }
    async function handleSubmit(e){
        e.preventDefault();
        if (!roomName.trim() || !category)
            return ;
        const roomData = {roomName, category, description};
        const res = await fetch("/api/creatRoom");
        const dt = await res.json();
        console.log("1: " + roomData.category, "2: " + roomData.description, "3: " + roomData.roomName);
        console.log(dt.message);
        resetStat();
        setOpen(false);
    }

    return (<>
    {/* <p className="text-red-900" >{dt}</p> */}
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
            <Button className="h-10 w-50 bg-[#615fff] text-white font-medium">+ New room</Button>
        </DialogTrigger>
        <DialogContent className="w-md bg-white">
        <form onSubmit={handleSubmit} className="space-y-6">
            <DialogHeader>
                <DialogTitle className="font-bold text-gray-900">Create a study room</DialogTitle>
            </DialogHeader>
            <div className="space-y-2">
                <p className="font-semibold text-gray-900">Room name <span className="text-red-500">*</span></p>
                <Input className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-[#8b5cf6]"  value={roomName} onChange={(e) => setRoomName(e.target.value)} type="text" placeholder='e.g. Algorithms Study Group'/>
            </div>
            <div>
                <p className="font-semibold text-gray-900" >Description</p>
                <Input className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-[#8b5cf6]"  value={description} onChange={e => setDescription(e.target.value)} type="text" placeholder='What will you be studying? Any prerequisites or goals?'/>
            </div>
            <p className="font-semibold text-gray-900">Category <span className="text-red-500">*</span></p>
            <Select value={category} onValueChange={(value) => setCategory(value)}>
                <SelectTrigger className="h-11 rounded-lg border-[#b06cf7] focus-visible:border-[#b06cf7]">
                    <SelectValue placeholder="Select your category"/> 
                </SelectTrigger>
            <SelectContent  className="rounded-lg border border-gray-300 bg-white">
                <SelectGroup>
                {
                    categories.map((CATEGORY) => (<SelectItem value={CATEGORY} key={CATEGORY} className="cursor-pointer text-gray-900 hover:bg-[#615fff] hover:text-white">{CATEGORY}</SelectItem>))
                }
                </SelectGroup>
            </SelectContent>
            </Select>
            <div className="flex justify-center">
                <Button className=" w-60 bg-[#615fff] text-white" disabled={!roomName.trim() || !category}  type="submit">Create Room</Button>
            </div>
        </form>
        </DialogContent>
    </Dialog>
    </>);
}

export default CreateRoom;