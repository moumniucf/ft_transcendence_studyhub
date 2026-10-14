import { Button } from '../../@/components/ui/button';
import './page.css'

function Dashboard()
{
    function test(){
        alert("TEASTTT");
    }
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
            <Button onClick={test}>Click to change theme mode</Button>
        </form>
    </>);
}

export default Dashboard;