"use client";
import {Label} from '../../@/components/ui/label';
import {Button} from '../../@/components/ui/button';
import {Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger} from '../../@/components/ui/dialog';
import {Input} from '../../@/components/ui/input'
import {Select, 
    SelectItem, 
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup} from '../../@/components/ui/select'
import { useState } from 'react';


function CreatRoom()
{

    const[roomName,setRoomName] = useState("");
    const[category,setCategory] = useState("");
    const[description,setDescrption] = useState("");

    function handleSubmit(e){
        e.preventDefault();
        if (!roomName.trim() || !category)
            return ;
        const Data = {roomName, category, description};
        console.log("1: " + Data.category, "2: " + Data.description, "3: " + Data.roomName);
    }

    return (<>
    <Dialog >
        <DialogTrigger>
            <Button className="h-[32px] w-[130.6px] bg-[#615fff] text-white font-mediuam">+ New room</Button>
        </DialogTrigger>
        <DialogContent className="h-[] w-[398px]">
        <form onSubmit={handleSubmit} className="space-y-4">
            <DialogHeader>
                <DialogTitle>Create a study room</DialogTitle>
            </DialogHeader>
            <div className="space-y-2">
                <Label>Room name</Label>
                <Input value={roomName} onChange={(e) => setRoomName(e.target.value)} type="text" placeholder='e.g. Algorithms Study Group'/>
            </div>
            <Label>Category</Label>
            <Select value={category} onValueChange={(value) => setCategory(value)}>
                <SelectTrigger>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="Chemistry">Chemistry</SelectItem>
                        <SelectItem value="Physics">Physics</SelectItem>
                        <SelectItem value="Philosophy">Philosophy</SelectItem>
                        <SelectItem value="Economics">Economics</SelectItem>
                        <SelectItem value="Biology">Biology</SelectItem>
                        <SelectItem value="History">History</SelectItem>
                        <SelectItem value="Literature">Literature</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
            <p>Description</p>
            <Input value={description} onChange={e => setDescrption(e.target.value)} type="text" placeholder='What will you be studying? Any prerequisites or goals ?'/>
            {/* <p>{description}</p> */}
            <Button disabled={!roomName.trim() || !category}  type="submit">Create Room</Button>
            {/* <input type="checkbox"/> */}
        </form>
        </DialogContent>
    </Dialog>
    </>);
}

export default CreatRoom;


    // const[privte,setPrivate] = useState(false);
//     function submitValidation(){
//         let newError = {roomName:"", category:"", description:""};
//         if (!roomName.trim())
//             newError.roomName = "Room Name is required";
//         if (!category)
//             newError.category = "Category is required";
//         if (!description.trim())
//             newError.description = "Description is required";
//         setErrors(newError);
//         return (Object.values(newError).every(error => error === ""));
//     }


//     function handleSubmit(e){
//         e.preventDefault();
//         const isValid = submitValidation();
//         if (!isValid)
//         {
//             console.log("Failed");
//             return;
//         }
//         console.log("Succes");
// }