function dash()
{
    return (<>
        <p>Dashboard</p>
        <form>
            <input type="text" placeholder="Search courses,rooms,notes..."/>
            <button aria-placeholder="">+ New room</button>
            <button aria-placeholder="">+ Creat Room</button>
            <div>Rooms joined</div>
            <div>Session</div>
            <div>Hours studied</div>
            <div>Files shared</div>
        </form>
    </>);
}

export default dash;