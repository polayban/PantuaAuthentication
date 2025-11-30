'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-700 to-pink-600 text-white">

      {/* TOP BAR */}
      <header className="flex justify-between items-center px-6 sm:px-12 py-6">
        <h1 className="text-xl font-bold tracking-wider">PANTUA</h1>

        <div className="space-x-3">
          <button
            onClick={() => router.push('/login')}
            className="bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Login
          </button>

          <button
            onClick={() => router.push('/register')}
            className="bg-white text-black px-5 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Register
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex justify-center px-6">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-8 min-h-[65vh]">

          {/* LEFT LOGO */}
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <Image
                src="/nextjs.svg"
                alt="NextJS Logo"
                width={260}
                height={260}
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* CENTER TEXT */}
          <div className="text-center space-y-4">
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold">
              WELCOME
            </h2>

            <p className="text-xl">TO</p>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
              NextJS and NestJS
            </h3>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
              Authentication
            </h3>
          </div>

          {/* RIGHT LOGO */}
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl">
              <Image
                src="/nestjs.svg"
                alt="NestJS Logo"
                width={260}
                height={260}
                className="object-contain"
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
