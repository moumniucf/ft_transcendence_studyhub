import Button from "@/components/button";
import LoginForm from "@/components/login-form";
import RegisterForm from "@/components/register-form";
import Image from "next/image";
import Link from "next/link";

export default function Register() {
  return (
    <div className="flex flex-1 flex-col justify-center items-center p-6">
      <div className="flex flex-col w-full max-w-sm gap-7">
        <Image src="dark-logo.svg" alt="Logo" width={0} height={0} className="w-36 h-auto" preload />
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-sm text-gray-500">Join thousands of students already collaborating.</p>
        </div>
        <Button bgColor="" textColor="text-slate-700" className="border-border shadow-sm">
          <Image src="google-logo.svg" alt="logo" width={0} height={0} className="w-4 h-auto" preload />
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
        <RegisterForm />
        <p className=" text-center text-gray-400 text-xs">By signing up you agree to our Terms of Service and Privacy Policy.</p>
        <p className="text-center text-gray-500 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-indigo-500 hover:text-indigo-600 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
