

// .chat-header {
//     padding: 14px 16px;
//     border-bottom: 1px solid #e5e7eb;
//     font-weight: 600;
//     font-size: 0.95rem;
//     color: #111827;
//     background-color: #f9fafb;
// }

export function HeaderChatWindow({friendName}: {friendName?: string })
{
    return (
        <div className='p-3.5 px-4 border-b border-gray-200 font-semibold text-gray-900
        bg-gray-50'>{friendName ? `Chat With ${friendName}` : "Room Chat"}</div>
    );
}