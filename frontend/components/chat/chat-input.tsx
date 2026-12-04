"use client";

import React, { Dispatch, SetStateAction, useContext, useState } from "react";
import { SendMessagePayload } from "./types.chat";
import { CurrentUserContext } from "@/lib/auth-provider";
import { toast } from "sonner";
import { ErrorToaster } from "../Toasts";
import './RoomChat.css';
import { Send } from "lucide-react";
import { IoSend } from "react-icons/io5";


interface InputChat {
    text: string;
    setText: Dispatch<SetStateAction<string>>;
    setMessages: React.Dispatch<React.SetStateAction<SendMessagePayload[]>>;
}



export function InputChat({onSend}: {onSend: (text: string) => void})
{

    const [text, setText] = useState("");

    function handleSend()
    {
        const content = text.trim();

        console.log(content);

        if (!content) return;

        onSend(content);
        setText('');
    }



    return (<div className='chat-input-area h-16 shrink-0'>
        <input className='chat-input ' value={text} placeholder='writing...'
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' ) handleSend(); }}/>
        <button className='chat-send-btn rounded-1xl ' onClick={handleSend}><IoSend /></button>
    </div>);
}