"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-4">
      <h1 className="text-2xl font-bold">Welcome to Web Game</h1>

      <button onClick={() => signIn("google")} className="btn">
        Login with Google
      </button>

      <button onClick={() => signIn("facebook")} className="btn">
        Login with Facebook
      </button>

      <button onClick={() => signIn("line")} className="btn">
        Login with LINE
      </button>
    </div>
  );
}
