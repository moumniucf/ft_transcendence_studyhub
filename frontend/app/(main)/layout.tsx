import Aside from "@/components/aside";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full">
      <Aside />
      <main className="flex-1">{children}</main>
    </div>
  );
}
