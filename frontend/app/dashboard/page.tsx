import './page.css'

// import { Button } from "@/components/ui/button";


function Dashboard()
{
    return (<>
        <p>Dashboard</p>
        <form>
            <input className="search" type="text" placeholder="Search courses,rooms,notes..."/>
            <button className="NewRoom">+ New room</button>
            {/* <button className="CreatRoom">+ Creat Room</button> */}
            <div>Rooms joined</div>
            <div>Session</div>
            <div>Hours studied</div>
            <div>Files shared</div>
            {/* <Button>Click to change theme mode</Button> */}
        </form>
    </>);
}

export default Dashboard;