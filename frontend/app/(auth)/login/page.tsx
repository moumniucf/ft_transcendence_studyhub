import Button from "@/components/button";
import LoginForm from "@/components/login-form";
import Image from "next/image";
import Link from "next/link";

export default function Login() {
  return (
    <main className="flex flex-1 flex-col justify-center items-center p-6">
      <div className="flex flex-col w-full max-w-sm gap-7">
        <Image src="/logos/dark-logo.svg" alt="Logo" width={0} height={0} className="w-36 h-auto" preload />
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
          <p className="text-sm text-gray-500">Sign in to continue to your workspace.</p>
        </div>
        <Button bgColor="" textColor="text-slate-700" className="border-border shadow-sm">
          <Image src="/logos/google-logo.svg" alt="logo" width={0} height={0} className="w-4 h-auto" preload />
          Google
        </Button>
        <div
          className="
          flex items-center gap-3 text-xs text-slate-400
          before:h-px before:flex-1 before:bg-slate-200
          after:h-px after:flex-1 after:bg-slate-200
        "
        >
          or continue with email
        </div>
        <LoginForm />
        <p className="text-center text-gray-500 text-sm">
          Don't have an account?{" "}
          <Link href="/" className="text-indigo-500 hover:text-indigo-600 font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
