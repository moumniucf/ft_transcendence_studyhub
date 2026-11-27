import { create } from 'zustand';
// Learning

export const useAuth = create<AuthState>((set) => ({
  token: localStorage.getItem("token"),
  login:  (t) => { localStorage.setItem("token", t); set({ token: t }); },
  logout: ()  => { localStorage.removeItem("token");  set({ token: null }); },
  setToken: (t) => {
    if (t) localStorage.setItem("token", t);
    else localStorage.removeItem("token");
    set({ token: t });
  },
}));



// Learning

useAuth.subscribe((state, prev) => {
  if (state.token !== prev.token) {
    syncSocketAuth(state.token);   
  }
});



let currentToken: string | null = null;

export const socket = io(url, {
  autoConnect: false,
  auth: (cb) => cb({ token: currentToken }),
});

export function syncSocketAuth(token: string | null) {
  currentToken = token;
  if (!token) { socket.disconnect(); return; }

  if (!socket.disconnected())
  {
      socket.disconnect().connect();
      return;
  }

  socket.connect();
}





function ChatA() {
  useEffect(() => {
    socket.on("msg", handlerA);
    return () => socket.off("msg", handlerA);
  }, []);
}

function ChatB() {
  useEffect(() => {
    socket.on("msg", handlerB);
    return () => socket.off("msg", handlerB);
  }, []);
}



function useOnMessage(handler: (m: string) => void) {
  useEffect(() => {
    socket.on("msg", handler);
    return () => socket.off("msg", handler);
  }, [handler]);
}

function ChatA() {
  useOnMessage(handlerA);
}

function ChatB() {
  useOnMessage(handlerB);
}




import { create } from "zustand";
import { useUIStore } from "@/stores/ui-store";
import toast from "react-hot-toast";


export const useUIStore = create((set) => ({
  currentPage: "dashboard",
  setCurrentPage: (page: string) => set({ currentPage: page }),
}));


const handleNewNotification = (data: { type: string, message: string }) => {
  const currentPage = useUIStore.getState().currentPage;

  if (currentPage === "notifications") {
      useNotificationStore.getState().addToList(data);
      return;
  }

  toast.success(data.message);
  useNotificationStore.getState().incrementUnread();

  if (data.type === "friend_request" && currentPage === "friends") {
      useFriendStore.getState().showAcceptButton(data);
  }
};

socket.on("new_notification", handleNewNotification);



"use client";
import { useEffect } from "react";
import { useUIStore } from "@/stores/ui-store";

export default function NotificationsPage() {
  const setCurrentPage = useUIStore((s) => s.setCurrentPage);

  useEffect(() => {
    setCurrentPage("notifications");
    return () => setCurrentPage("dashboard");
  }, []);

  return <div>...</div>;
}











let res;

try {
  res = await API<User>("users/me", "GET");
}
catch (error) {
  if (isRedirectError(error)) throw error;
  return <ErrorPage />
}