import StateBox from "@/components/state-box";
import { FiBookOpen, FiClock, FiFileText, FiUsers } from "react-icons/fi";
import { ProfileCard } from "./ProfileCard";
import { Activities } from "@/components/Activities";

export default function MyProfile() {

  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto pb-4">
      <ProfileCard />
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StateBox icon={FiBookOpen} title="Rooms" total="7" />
        <StateBox icon={FiUsers} title="Friends" total="42" />
        <StateBox icon={FiClock} title="Hours" total="128" />
        <StateBox icon={FiFileText} title="Files" total="34" />
      </div>
      <Activities path="activity-logs"/>
    </div>
  );
}
