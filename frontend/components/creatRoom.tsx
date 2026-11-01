"use client";
import {Button} from '../@/components/ui/button';
import {Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger} from '../@/components/ui/dialog';
import {Input} from '../@/components/ui/input'
import {Select, 
    SelectItem, 
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup} from '../@/components/ui/select'
import { useState } from 'react';


function creatRoom()
{

    const[roomName,setRoomName] = useState("");
    const[category,setCategory] = useState("Select Your Category");
    const[description,setDescrption] = useState("");

    function handleSubmit(e){
        e.preventDefault();
        if (!roomName.trim() || !category)
            return ;
        const Data = {roomName, category, description};
        console.log("1: " + Data.category, "2: " + Data.description, "3: " + Data.roomName);
    }

    return (<>
    <Dialog>
        <DialogTrigger>
            <Button className="h-10 w-50 bg-[#615fff] text-white font-mediuam">+ New room</Button>
        </DialogTrigger>
        <DialogContent className="h-107.5 w-[448]">
        <form onSubmit={handleSubmit} className="space-y-8">
            <DialogHeader className="space-y-0">
                <DialogTitle className="font-bold text-gray-900">Create a study room</DialogTitle>
            </DialogHeader>
            <div className="space-y-2">
                <p className="font-semibold text-gray-900">Room name <span className="text-red-500">*</span></p>
                <Input className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-[#8b5cf6]"  value={roomName} onChange={(e) => setRoomName(e.target.value)} type="text" placeholder='e.g. Algorithms Study Group'/>
            </div>
            <div>
                <p className="font-semibold text-gray-900" >Description</p>
                <Input className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-[#8b5cf6]"  value={description} onChange={e => setDescrption(e.target.value)} type="text" placeholder='What will you be studying? Any prerequisites or goals ?'/>
            </div>
            <p className="font-semibold text-gray-900">Category</p>
            <Select value={category} onValueChange={(value) => setCategory(value)}>
                <SelectTrigger className="h-11 rounded-lg border-[#b06cf7] focus-visible:border[#b06cf7]">
                    <SelectValue/>
                </SelectTrigger>
                <SelectContent  className="rounded-lg border border-gray-300 bg-white">
                    <SelectGroup >
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Computer Science">Computer Science</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Mathematics">Mathematics</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Chemistry">Chemistry</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Physics">Physics</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Philosophy">Philosophy</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Economics">Economics</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Biology">Biology</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="History">History</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Literature">Literature</SelectItem>
                        <SelectItem className="cursor-pointer text-black-500 hover:bg-gray-300" value="Other">Other</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <div className="flex justify-end">
                <Button className="bg-[#615fff] text-white" disabled={!roomName.trim() || !category}  type="submit">Create Room</Button>
            </div>
        </form>
        </DialogContent>
    </Dialog>
    </>);
}

export default creatRoom;
