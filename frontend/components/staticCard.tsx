import StateBox from "@/components/state-box";
import { FiBookOpen, FiClock, FiFileText, FiUsers } from "react-icons/fi";

export default function StaticCard() {
  return (
    <>
      <div className="flex justify-center bg-red-600">
        <div className="max-w-4xl p-6 bg-amber-400 flex ">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-green-600">
            <StateBox icon={FiBookOpen} title="Rooms" total="7"/>
            <StateBox icon={FiUsers} title="Friends" total="42" />
            <StateBox icon={FiClock} title="Hours" total="128" />
            <StateBox icon={FiFileText} title="Files" total="34" />
          </div>
        </div>
      </div>
    </>
  );
}
