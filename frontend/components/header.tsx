import { RxHamburgerMenu } from "react-icons/rx";

export default function Header({ label }: { label: string }) {
  return (
    <header className="flex justify-between items-center px-4 h-14 bg-white border-b border-gray-200">
      <div className="flex justify-center items-center gap-3 font-semibold text-gray-900">
        <RxHamburgerMenu className="h-5 w-5 text-zinc-600 lg:hidden" />
        {label}
      </div>
      <RxHamburgerMenu className="h-5 w-5" />
    </header>
  );
}
