import './page.css'
import Test from './test';
import * as AllFile from "./test";

function Dashboard()
{
    return (<>
        <p>Dashboard</p>
        <form noValidate>
            <input className="search" type="text" placeholder="Search courses,rooms,notes..."/>
            <button className="NewRoom">+ New room</button>
            {/* <button className="CreatRoom">+ Creat Room</button> */}
            <div>Rooms joined</div>
            <div>Session</div>
            <div>Hours studied</div>
            <div>Files shared</div>
        </form>
    </>);
}

export default Dashboard;