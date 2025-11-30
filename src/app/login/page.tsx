'use client';

import { useRouter } from 'next/navigation';
import { useState, FormEvent } from 'react';
import { API_BASE } from '@/lib/config';
import { saveToken } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!username || !password) {
      setError('Username and password are required');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      console.log('LOGIN RESPONSE:', data);

      // ✅ Accept ALL backend token formats
      const token =
        data.accessToken ||
        data.access_token ||
        data.token;

      if (!res.ok || !token) {
        throw new Error(data.message || data.error || 'Invalid username or password');
      }

      // ✅ SAVE TOKEN
      saveToken(token);

      // ✅ REDIRECT
      router.push('/dashboard');

    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-800 to-pink-700 px-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-xl p-6 sm:p-8 text-white">

        <h1 className="text-3xl font-bold text-center mb-4">WELCOME BACK</h1>
        <p className="text-center text-gray-300 mb-6">Login to your account</p>

        <form onSubmit={handleLogin} className="space-y-4">

          {/* USERNAME */}
          <input
            className="w-full rounded-md bg-white/20 px-4 py-2 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />

          {/* PASSWORD */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              className="w-full rounded-md bg-white/20 px-4 py-2 pr-10 placeholder-gray-300 outline-none focus:ring-2 focus:ring-white"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-8 0-11-8-11-8a18.55 18.55 0 0 1 4.06-5.94" />
                  <path d="M1 1l22 22" />
                  <path d="M9.88 9.88A3 3 0 0 0 14.12 14.12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>

          {/* ERROR */}
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* BUTTON */}
          <button
            disabled={loading}
            className="w-full bg-white text-black font-semibold rounded-md py-2 hover:bg-gray-200 transition disabled:opacity-50"
            type="submit"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="text-center text-sm mt-5">
          Don&apos;t have an account?{" "}
          <span
            onClick={() => router.push('/register')}
            className="underline cursor-pointer hover:text-gray-300"
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
}
