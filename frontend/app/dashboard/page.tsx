import './page.css'
import Trr, {Paragraphe as Td} from './test';
import * as AllFile from "./test";



const name:string = "youssef";
console.log(AllFile);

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
            <Td/>
            <Trr/>
        </form>
    </>);
}

export default Dashboard;