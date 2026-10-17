"use client";

import Header from "@/components/header";
import { CurrentUserContext } from "@/lib/auth-provider";
import { useContext } from "react";

export default function Dashboard() {
  const user = useContext(CurrentUserContext);

  return (
    <>
      <Header label="Dashboard"></Header>
      <main className="flex">
        Dashboard
        <br />
        id : {user?.id}
        <br />
        user : {user?.username}
        <br />
        role : {user?.role}
        <br />
      </main>
    </>
  );
}
