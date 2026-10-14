import { HiOutlineLightningBolt } from "react-icons/hi";

export default function Logo({ icon = false, dark = false }: { icon?: boolean; dark?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex justify-center items-center w-8 h-8 bg-indigo-500 rounded-lg">
        <HiOutlineLightningBolt className="w-4.5 h-4.5 text-white" />
      </div>
      {!icon && <p className={`text-xl font-semibold ${dark ? "text-gray-900" : "text-white"}`}>StudyHub</p>}
    </div>
  );
}
