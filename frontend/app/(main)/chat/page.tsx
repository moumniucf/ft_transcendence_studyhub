"use client";


import { useEffect, useState } from "react";
import './chatFiend.css'



function createBoxPersonInfo() {

}


function SidebarChat() {

  const [frinds, setFriends] = useState([]);
  const [lastMessage, setLastMessage] = useState([]);

  useEffect(() => {
    // Fetch friends and last messages from the backend
  }, [lastMessage])


  return (<div className="sid-bare">
        friend Messages
    </div>);
}



export default function Chat() {
  return (
    <div>
      <SidebarChat />
    </div>
  );
}
