// "use client";


// import { useEffect, useState } from "react";
// import './chatFiend.css'
// import { FriendItem } from "@/components/chat/components/friends-item";
// import { SearchDto } from "@/lib/types";
// import { HeaderChatWindow } from "@/components/chat/components/chat-header";
// import { API } from "@/lib/getAPI";
// import { isRedirectError } from "next/dist/client/components/redirect-error";
// import ErrorPage from "@/components/error-page";
// import { useFriends } from "@/hooks/use-friends";




// type Id = {
//     id: string,
// };



// function createBoxPersonInfo() {

// }



// function SidebarChat1() {

//   const [frinds, setFriends] = useState([]);
//   const [lastMessage, setLastMessage] = useState([]);

//   useEffect(() => {
//     // Fetch friends and last messages from the backend
//   }, [lastMessage])


//   return (<div className="sid-bare bg-amber-950 flex-1">
//          Messages
//     </div>);
// }


export default function Chat() {
  
//   const [selectedFriend, setSelectedFriend] = useState<SearchDto | null>(null);
//   const [chatId, setChatId] = useState<string | null>(null);



//   const handleSelectFriend = async () => {
  
//      let res;
    
//       try {
//           res = await API<Id>(`/chats/direct/${selectedFriend?.id}`, "POST");
//           if (res.ok)
//           {
//             setChatId(res.data.id);
//           }
//           else
//           {
//             if (isRedirectError(res.error)) throw res.error;
//             return <ErrorPage />
//           }
//       }
//       catch (error) {
//           if (isRedirectError(error)) throw error;
//           return <ErrorPage />
//       }

//   }
  

  return (
    <div>
      {/* <FriendItem friend={data} lastMessage="Hello I am Moussaab" onSelect={(setSelectedFriend)}></FriendItem> */}
    </div>
  );

//   return (<div>Chat</div>)
}
