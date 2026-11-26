"use client";
import { API } from '@/lib/getAPI';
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
import { ErrorCode } from "@/lib/types";
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import ErrorPage from './error-page';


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

export default function CreateRoom()
{
    const[roomName,setRoomName] = useState("");
    const[category,setCategory] = useState<string | null>("");
    const[description,setDescription] = useState("");
    const[open,setOpen] = useState(false);

    function resetStat(){
        setRoomName("");
        setCategory("");
        setDescription("");
    }

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  if (!roomName.trim() || !category) return;

  try {
    // 1. Sift l-object direct (bla { body: JSON.stringify(...) })
    const response = await API<any>("rooms", "POST", {
      name: roomName.trim(),
      category,
      ...(description.trim() && { description: description.trim() }),
    });

    // 2. Checki response.ok qbel ma-t-sed l-modal
    if (!response.ok) {
      console.error("API Error:", response.error);
      // setError(response.error?.message || "Failed to create room");
      return;
    }

    console.log("Created ==>", response.data);
    resetStat();
    setOpen(false);
  } catch (error) {
    if (isRedirectError(error)) throw error;
    console.error("Network Error:", error);
  }
}
    return (<>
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
