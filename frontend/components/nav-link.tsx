"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  to,
  label,
  onClick,
  className = "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
  children,
}: {
  to: string;
  label: string;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === to || pathname.startsWith(`${to}/`);
  return (
    <Link
      href={to}
      prefetch={to === "/logout" ? false : undefined}
      onClick={onClick}
      className={`
        flex items-center gap-2.5 px-2.5 py-2
        rounded-md text-sm [&>svg]:text-base transition-colors
        ${isActive ? "text-zinc-100 bg-zinc-800 [&>svg]:text-indigo-400" : className}
        `}
    >
      {children}
      {label}
    </Link>
  );
}
