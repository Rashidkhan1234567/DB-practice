"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";

export default function CreateAccountPage() {
  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 async function handleSubmit(e) {
    e.preventDefault();
  try {      
    const userData = { username, email, password };
    const user = await axios.post("http://localhost:5000/createacc", userData);
    console.log('Registration successful:', user.data);
    } catch (error) {
      console.error('Registration error:', error);
    }  
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0b1020] p-6">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-b from-[#0f1724]/80 to-[#0b1220]/70 p-8 shadow-2xl ring-1 ring-white/6">
        <h2 className="mb-2 text-center text-2xl font-semibold text-white">
          Create account
        </h2>
        <p className="mb-6 text-center text-sm text-zinc-400">
          Fill in the details to create your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-zinc-300"
            >
              Full name
            </label>
            <input
              id="name"
              value={username}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
              className="w-full rounded-lg bg-[#0b1220] border border-white/6 px-4 py-2 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-zinc-300"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full rounded-lg bg-[#0b1220] border border-white/6 px-4 py-2 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-zinc-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Choose a secure password"
              required
              className="w-full rounded-lg bg-[#0b1220] border border-white/6 px-4 py-2 text-sm text-white placeholder:text-zinc-500 outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <button
            className="w-full rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            type="submit"
          >
            Create account
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-zinc-400">
          <Link
            href="/login"
            className="text-sm font-medium text-violet-400 hover:underline"
          >
            Already have an account?
          </Link>
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-200">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
