"use client";


import { useEffect, useState } from "react";
import './chatFiend.css'
import { FriendItem } from "@/components/chat/friends-item";
import { SearchDto } from "@/lib/types";
import { HeaderChatWindow } from "@/components/chat/chat-header";
import { API } from "@/lib/getAPI";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import ErrorPage from "@/components/error-page";
import { useFriends } from "@/hooks/use-friends";
import { FriendsList } from "@/components/chat/friends-list";
import { UserExclamationPoint } from "lucide-react";
import { ChatWindow } from "@/components/chat/chat-window";
import { Chat } from "@/components/chat/chat";




type Id = {
    id: string,
};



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


export default function ChatPage() {
  
  const [selectedFriend, setSelectedFriend] = useState<SearchDto | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const {friends, setFriends} = useFriends();
  
  let varible = 0;

  useEffect( () => {
    const SetDataFriends = async () => {

      try {
        const res = await API<{data: SearchDto[]}>('all-friends');

          if (res.ok)
          {
            setFriends(res.data.data);
          }
          else
          {
            if (isRedirectError(res.error)) throw res.error;
            return <ErrorPage />
          }
      }
      catch (error) {
          if (isRedirectError(error)) throw error;
          return <ErrorPage />
      }
    }

    SetDataFriends();
  
  }, [varible, setFriends]);


  const handleSelectFriend = async (friend: SearchDto) => {
  
     let res;
    console.log("handleSelectFriend");
      try {
          const res = await API<Id>(
            `chats/direct/${friend.id}`,
            "POST"
          );

          console.log(res.status);
          if (res.ok)
          {
            setSelectedFriend(friend);
            setChatId(res.data.id);
          }
          else
          {
            if (isRedirectError(res.error)) throw res.error;
            return <ErrorPage />
          }
      }
      catch (error) {
          if (isRedirectError(error)) throw error;
          return <ErrorPage />
      }

  }
  

  return (
    <div>
      {chatId ? 
          <Chat chatId={chatId}/>
          : <FriendsList lastMessage="Hello This Just A fix Message" onSelect={handleSelectFriend} />}
    </div>
  );
}
