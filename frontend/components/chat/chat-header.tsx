
import './RoomChat.css';


export function HeaderChatWindow({friendName}: {friendName?: string })
{
    return (
        <div className='p-3.5 px-4 border-b border-gray-200 font-semibold text-gray-900
        bg-gray-50'>{friendName ? `Chat With ${friendName}` : "Room Chat"}</div>
    );
}