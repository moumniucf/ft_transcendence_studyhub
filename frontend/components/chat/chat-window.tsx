'use client'

import { useState, useRef, useLayoutEffect, useContext } from 'react';
import { iMessageItem } from './types.chat.js';
import './RoomChat.css';
import { API } from '@/lib/getAPI.js';
import { HeaderChatWindow } from './chat-header.js';
import { InputChat } from './chat-input.js';
import { toast } from 'sonner';
import { CurrentUserContext } from '@/lib/auth-provider';
import { ErrorToaster } from '../Toasts.js';

const PAGE_SIZE = 50;


function OwnMsg({ message }: { message: iMessageItem }) {
  return (
    <div className='message-wrapper own'>
      <div className='message-bubble'>{message.content}</div>
    </div>
  );
}

function OtherMsg({ message }: { message: iMessageItem }) {
  return (
    <div className='message-wrapper other'>
      <span className='message-sender'>{message.senderName}</span>
      <div className='message-bubble'>{message.content}</div>
    </div>
  );
}

export function ChatWindow({ chatMessage }: { chatMessage: iMessageItem[]}) {
  // const containerRef = useRef<HTMLDivElement>(null);

  const user = useContext(CurrentUserContext);

  if (!user)
  {
      // ErrorToaster("Message Cant Send");
      return ;
  }

  // const userId = Context of user;



  // useLayoutEffect(() => {
  //   const el = containerRef.current;
  //   if (el) el.scrollTop = el.scrollHeight;
  // }, []);



  // async function handleScroll(e: React.UIEvent<HTMLDivElement>) {
  //   if (e.currentTarget.scrollTop > 10 || isLoadingRef.current || !hasMore || messages.length === 0) return;

  //   isLoadingRef.current = true;
  //   try {
  //     const params = new URLSearchParams({
  //       limit: String(PAGE_SIZE),
  //       before: String(messages[0].id),
  //     });
      
  //     const older = await API<iMessageItem[]>(`/chat/history?${params}`);
  //     if (!older.ok)
  //     {
  //         return toast.error("Unable to reach the server. Please try again", {
  //           toasterId: "getChat",
  //         });
  //     }


  //     setHasMore(older.data.length === PAGE_SIZE);
  //     prevScrollHeightRef.current = containerRef.current?.scrollHeight ?? null;
  //     setMessages(prev => [...older.data, ...prev]);
  //   } catch (error) {
  //     console.error(error instanceof Error ? error.message : error);
  //   } finally {
  //     isLoadingRef.current = false;
  //   }
  // }

  return (
    <div className='chat-frame'>
      <div className='chat-messages' /*ref={containerRef} onScroll={handleScroll}*/>
        {chatMessage.map(m =>
          m.senderId === user.id
            ? <OwnMsg key={m.senderId} message={m} />
            : <OtherMsg key={m.senderId} message={m} />
        )}
      </div>
    </div>
  );
}
