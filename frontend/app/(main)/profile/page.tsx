import Header from "@/components/header";
import StateBox from "@/components/state-box";
import { FiBookOpen, FiClock, FiFileText, FiUsers } from "react-icons/fi";

export default function Profile() {
  return (
    <>
      {/* <Header label="Profile"></Header> */}
      <main className="">
        <div className="m-19 flex justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-6xl">
            <StateBox icon={FiBookOpen} title="Rooms" total="7"/>
            <StateBox icon={FiUsers} title="Friends" total="42"/>
            <StateBox icon={FiClock} title="Hours" total="128"/>
            <StateBox icon={FiFileText} title="Files" total="34"/>
          </div>
        </div>
      </main>
    </>
  );
}
