import Logo from "@/components/logo";
import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="w-full flex">
      <aside className="flex flex-col w-56 bg-zinc-900 p-2">
        <Logo />
        <Link href="/dashboard">dashboard</Link>
        <Link href="/rooms">rooms</Link>
        <Link href="/friends">friends</Link>
        <Link href="/chat">chat</Link>
        <Link href="/files">files</Link>
      </aside>
      {children}
    </main>
  )
}
