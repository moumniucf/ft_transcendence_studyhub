"use client"

import { createContext } from "react";

export type User =
  | {
      id: string;
      username: string;
      role: "admin" | "user";
    }
  | undefined;

export const CurrentUserContext = createContext<User>(undefined);

export function CurrentUserProvider({ children, user }: { children: React.ReactNode; user: User }) {
  return <CurrentUserContext.Provider value={user}>{children}</CurrentUserContext.Provider>;
}