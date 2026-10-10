import Image from "next/image"
import Link from "next/link"

export default function Login() {
  return (
    <div className="flex flex-1 flex-col justify-center items-center p-6">
      <div className="flex flex-col w-full max-w-sm gap-7">
        <Image src="/dark-logo.svg" alt="Logo" width={0} height={0} className="w-36 h-auto" preload />
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back
          </h1>
          <p className="text-sm text-gray-500">
            Sign in to continue to your workspace.
          </p>
        </div>
        <button
          data-slot="button"
          data-variant="default"
          data-size="default"
          aria-invalid="true"
          className="
            inline-flex items-center justify-center gap-2
            h-9 px-4 py-2
            border border-border rounded-md shadow-sm
            text-sm font-medium text-slate-700
          "
          type="submit"
        >
          <Image src="/google-logo.svg" alt="logo" width={0} height={0} className="w-4 h-auto" preload />
          Google
        </button>
        <div className="
          flex items-center gap-3 text-xs text-slate-400
          before:h-px before:flex-1 before:bg-slate-200
          after:h-px after:flex-1 after:bg-slate-200
        "
        >
          or continue with email
        </div>
        <form action="" className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email adress</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full px-3 py-2 bg-transparent text-sm border border-border rounded-md shadow-xs"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              className="w-full px-3 py-2 bg-transparent text-sm border border-border rounded-md shadow-xs "
              required
            />
          </div>
          <button
            data-slot="button"
            data-variant="default"
            data-size="default"
            className="
              inline-flex items-center justify-center gap-2 
              h-9 px-4 py-2 bg-indigo-500 hover:bg-indigo-600
              rounded-md text-sm font-medium text-white
            "
            type="submit"
          >
            Sign in
          </button>
        </form>
        <p className="text-center text-gray-500 text-sm">
          Don't have an account?{" "}
          <Link href="/" className="text-indigo-500 hover:text-indigo-600 font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}