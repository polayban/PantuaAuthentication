"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, logoutUser } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  sub: number;
  username: string;
  role: string;
  exp: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<JwtPayload | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      setUser(decoded);
    } catch {
      logoutUser();
      router.push("/login");
    }
  }, [router]);

  if (!user) return null;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-900 via-purple-800 to-pink-700 flex justify-center items-center px-4 py-6">

      <div className="relative w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-10 text-white">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-xs tracking-widest text-white/60">DASHBOARD</p>
            <h1 className="text-3xl sm:text-5xl font-bold">
              WELCOME, {user.username}
            </h1>
          </div>

          <button
            onClick={() => {
              logoutUser();
              router.push("/");
            }}
            className="bg-white/20 px-6 py-2 rounded-lg font-semibold hover:bg-white/30 transition"
          >
            LOGOUT
          </button>
        </div>

        {/* Card */}
        <div className="space-y-6">
          
          <div className="flex justify-between border-b border-white/20 pb-2">
            <span>Username</span>
            <span className="font-semibold">{user.username}</span>
          </div>

          <div className="flex justify-between border-b border-white/20 pb-2">
            <span>Role</span>
            <span className="font-semibold">{user.role}</span>
          </div>

          <div className="pt-4">
            <p className="font-bold mb-2">Bearer Token</p>

            <div className="bg-black/40 min-h-[5rem] p-4 rounded-lg text-sm text-green-300 break-all">
              {getToken()}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
