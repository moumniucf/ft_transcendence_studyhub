import Link from "next/link";

export default function Rooms() {
  return (
    <>
      <Link href={"/rooms/132"} className="p-2 bg-amber-400 rounded-xl cursor-pointer">room 132</Link>
    </>
  );
}
