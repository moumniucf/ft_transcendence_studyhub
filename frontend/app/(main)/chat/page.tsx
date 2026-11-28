"use client";


import { useEffect, useState } from "react";
import './chatFiend.css'
import { FriendItem } from "@/components/chat/components/friends-item";
import { SearchDto } from "@/lib/types";



function createBoxPersonInfo() {

}



function SidebarChat1() {

  const [frinds, setFriends] = useState([]);
  const [lastMessage, setLastMessage] = useState([]);

  useEffect(() => {
    // Fetch friends and last messages from the backend
  }, [lastMessage])


  return (<div className="sid-bare bg-amber-950 flex-1">
         Messages
    </div>);
}

export default function Chat() {
  
  const data: SearchDto = {
    id: "10",
    username: "Moussaab",
    fullname: "Moussaab Jaouchi",
    avatar: '/default.png',
    isBlocked: true,
  };   
  
  return (
    <div className="flex">
      <FriendItem friend={data} lastMessage="Salam 3alykom hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh"/>
      {/* <SidebarChat1 /> */}
    </div>
  );
}
