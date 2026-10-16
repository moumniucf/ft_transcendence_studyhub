import Aside from "@/components/aside";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full text-sm bg-gray-50">
      <Aside />
      <div className="flex flex-col flex-1">
        {children}
      </div>
    </div>
  );
}
