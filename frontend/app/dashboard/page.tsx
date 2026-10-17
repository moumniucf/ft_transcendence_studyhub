"use client"
// import { count } from 'console';
import { useState } from "react";
import { Button } from '../../@/components/ui/button';
import './page.css'


function Dashboard()
{
    const [counter, setCounter] = useState(0);
    function test(){
        return (setCounter(counter + 1));
    }
    return (<>
        <p>Dashboard</p>
        {/* <form> */}
            <input className="search" type="text" placeholder="Search courses,rooms,notes..."/>
            <button className="NewRoom">+ New room</button>
            <div>Rooms joined</div>
            <div>Session</div>
            <div>Hours studied</div>
            <div>Files shared</div>
            <button className="Button" onClick={test}>Click</button>
            <p>Counter : {counter}</p>
        {/* </form> */}
    </>);
}

export default Dashboard;