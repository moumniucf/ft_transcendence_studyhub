"use client";

import React, { Dispatch, SetStateAction, useContext } from "react";
import { iMessageItem } from "./types.chat";
import { CurrentUserContext } from "@/lib/auth-provider";
import { toast } from "sonner";
import { ErrorToaster } from "../Toasts";
import './RoomChat.css';

// css




interface InputChat {
    text: string;
    setText: Dispatch<SetStateAction<string>>;
    setMessages: React.Dispatch<React.SetStateAction<iMessageItem[]>>;
}



export function InputChat({text, setText, setMessages}: InputChat)
{

    function handleSend() {

        const content = text.trim();
        const user = useContext(CurrentUserContext);

        if (!user)
        {
            ErrorToaster("Message Cant Send");
            return ;
        }

        if (!content) return;

        const ownMsg: iMessageItem = {
            senderId: user.id,
            senderName: user?.username,
            content: content,
        }

        setMessages(prev => [...prev, ownMsg]);
        setText('');
    }
    


    return (<div className='chat-input-area'>
        <input className='chat-input' value={text} 
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' ) handleSend(); }}/>
        <button className='chat-send-btn' onClick={handleSend}>send</button>
    </div>);
}