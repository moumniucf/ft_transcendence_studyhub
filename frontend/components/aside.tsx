import Logo from "./logo";
import { FaAngleLeft } from "react-icons/fa6";
import { RxPeople } from "react-icons/rx";
import { FaRegFolderOpen } from "react-icons/fa";
import { PiChatBold } from "react-icons/pi";
import { HiOutlineBookOpen } from "react-icons/hi";
import { LuLayoutDashboard } from "react-icons/lu";
import NavLink from "./nav-link";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: <LuLayoutDashboard /> },
  { to: "/rooms", label: "Rooms", icon: <HiOutlineBookOpen /> },
  { to: "/friends", label: "Friends", icon: <RxPeople className=" stroke-[0.5px]" /> },
  { to: "/chat", label: "Chat", icon: <PiChatBold /> },
  { to: "/files", label: "Files", icon: <FaRegFolderOpen /> },
];

export default function Aside() {
  return (
    <aside className="flex flex-col min-w-56 h-dvh sticky top-0 bg-zinc-900 border-r border-zinc-800">
      <div className="flex justify-between py-4 px-4 items-center border-b border-zinc-800">
        <Logo />
        <FaAngleLeft className=" text-zinc-500" />
      </div>
      <nav className="flex-1 text-white px-2 py-3 space-y-0.5">
        <ul className="flex flex-col gap-0.5 font-medium">
          {links.map(({ to, label, icon }) => (
            <li key={to}>
              <NavLink to={to}>
                {icon}
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="px-3 py-2 border-t border-zinc-800 space-y-0.5">
        <NavLink to="/profile">
          <FaAngleLeft></FaAngleLeft>
          {"profile"}
        </NavLink>
        <NavLink to="/setting">
          <FaAngleLeft></FaAngleLeft>
          {"setting"}
        </NavLink>
        <NavLink to="/louout">
          <FaAngleLeft></FaAngleLeft>
        </NavLink>
      </div>
    </aside>
  );
}
