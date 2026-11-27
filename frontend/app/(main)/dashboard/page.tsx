"use client";

import { CurrentUserContext } from "@/lib/auth-provider";
import { useContext } from "react";

export default function Dashboard() {
  const user = useContext(CurrentUserContext);

  return (
    <>
      Dashboard
      <br />
      id : {user?.id}
      <br />
      user : {user?.username}
      <br />
      role : {user?.role}
      <br />
      hasNotification: {user?.hasNotification? 'true':'false'}
    </>
  );
}
