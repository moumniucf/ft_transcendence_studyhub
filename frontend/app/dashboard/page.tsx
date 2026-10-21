"use client"
import { Button } from '../../@/components/ui/button';
import {   Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger, } from '../../@/components/ui/dialog';
import './page.css'


function Dashboard()
{
    return (<>
        <p>Dashboard</p>
        {/* <form> */}
            <input className="search" type="text" placeholder="Search courses,rooms,notes..."/>
            <button className="NewRoom">+ New room</button>
            <div>Rooms joined</div>
            <div>Session</div>
            <div>Hours studied</div>
            <div>Files shared</div>
        </form>
    </>);
}

export default Dashboard;
