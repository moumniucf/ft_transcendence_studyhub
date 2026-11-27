import { useState, useRef, useLayoutEffect } from 'react';
import { iMessageItem } from '../types/chat';
import '../css/RoomChat.css';
import { API } from '../../app/api.tsx'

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

export function Chat({ initialMessages, myId, roomId, senderName }: { initialMessages: iMessageItem[]; myId: string; roomId: string, senderName: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prevScrollHeightRef = useRef<number | null>(null);
  const isLoadingRef = useRef(false);

  const shouldScrollBottomRef = useRef(false);

  const [messages, setMessages] = useState<iMessageItem[]>(initialMessages);
  const [hasMore, setHasMore] = useState(true);


  const [text, setText] = useState<string>('');

  function handleSend() {

    const content = text.trim();

    if (!content) return;

    const ownMsg: iMessageItem = {
      id: crypto.randomUUID(),
      roomId: roomId,
      senderId: myId,
      senderName: senderName,
      content: content,
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => [...prev, ownMsg]);
    setText('');
  }

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (shouldScrollBottomRef.current) {
      el.scrollTop = el.scrollHeight;
      shouldScrollBottomRef.current = false;
    } else if (prevScrollHeightRef.current !== null) {
      el.scrollTop = el.scrollHeight - prevScrollHeightRef.current;
      prevScrollHeightRef.current = null;
    }
  }, [messages]);

  async function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    if (e.currentTarget.scrollTop > 10 || isLoadingRef.current || !hasMore || messages.length === 0) return;

    isLoadingRef.current = true;
    try {
      const params = new URLSearchParams({
        limit: String(PAGE_SIZE),
        before: String(messages[0].id),
      });
      const older = await API<iMessageItem[]>(`/chat/history?${params}`);

      setHasMore(older.length === PAGE_SIZE);
      prevScrollHeightRef.current = containerRef.current?.scrollHeight ?? null;
      setMessages(prev => [...older, ...prev]);
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
    } finally {
      isLoadingRef.current = false;
    }
  }

  return (
    <div className='chat-frame'>
      <div className='chat-header'>Room Chat</div>

      <div className='chat-messages' ref={containerRef} onScroll={handleScroll}>
        {messages.map(m =>
          m.senderId === myId
            ? <OwnMsg key={m.id} message={m} />
            : <OtherMsg key={m.id} message={m} />
        )}
      </div>

      <div className='chat-input-area'>
        <input className='chat-input' value={text} 
        onChange={e => setText(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' ) handleSend(); }}/>
        <button className='chat-send-btn' onClick={handleSend}>send</button>
      </div>
    </div>
  );
}