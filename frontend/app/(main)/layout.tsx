import Aside from "@/components/aside";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Aside />
      <div className="flex-1">{children}</div>
    </div>
  );
}
