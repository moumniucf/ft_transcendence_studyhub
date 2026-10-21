"use client"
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
import './page.css'


function CreatRoom()
{
    return (<>
    <Dialog >
        <DialogTrigger>
            <Button className="NewRoom">+ New room</Button>
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Create a study room</DialogTitle>
            </DialogHeader>
            <p>Room name</p>
            <form>
                <Input type="text" placeholder='e.g. Algorithms Study Group'/>
            </form>
            <p>Category</p>
            <Select>
                <SelectTrigger>
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup /*className="bg-white"*/>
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
            <form>
                <Input type="text" placeholder='What will you be studying? Any prerequisites or goals ?'/>
            </form>
            <Button>Creat Room</Button>
            {/* <input type="checkbox"/> */}
        </DialogContent>
    </Dialog>
    </>);
}

export default CreatRoom;
