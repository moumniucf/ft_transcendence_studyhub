import './page.css'

import { Button } from "@/components/ui/button";

const name:string = "youssef";

function Dashboard()
{
    return (<>
        <p>Dashboard</p>
        <form>
            <h1>{name}</h1>
            <input className="search" type="text" placeholder="Search courses,rooms,notes..."/>
            <button className="NewRoom">+ New room</button>
            <button className="CreatRoom">+ Creat Room</button>
            <div>Rooms joined</div>
            <div>Session</div>
            <div>Hours studied</div>
            <div>Files shared</div>
            <button>Click to change theme mode</button>
        </form>
    </>);
}

export default Dashboard;