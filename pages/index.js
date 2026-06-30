import React from 'react';
import Link from 'next/link';
import { LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import LoginForm from '../components/LoginForm';
import Image from 'next/image';

export default function LoginPage() {
  return (
  <>
    <title>TaskFlow - Login   </title>
    <main className="min-h-screen flex bg-white text-gray-800">
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 lg:flex-none lg:w-[500px] xl:w-[600px] lg:px-24">
      
          <div className="flex items-center gap-3 mb-8"  >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-gray-900">TaskFlow</span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Welcome back</h2>
          <p className="mt-2 text-sm text-gray-600">Please enter your details to sign in.</p>
        
          <div className="mt-10">
            <LoginForm />
            <div className="mt-10 text-center text-sm text-gray-600">
              New to TaskFlow?{' '}
              <Link href="/register" className="font-semibold leading-6 text-blue-600 hover:text-blue-500">
                Create an account
              </Link>
            </div>
          </div>
      </div>

      <div className="hidden lg:block relative flex-1 bg-[var(--surface)] overflow-hidden">
        <Image
          src="todo.avif"
          alt="A person checking off items on a to-do list"
          width={1920}
          height={1280}
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(50,48,44,0.65)] via-[rgba(15,23,42,0.35)] to-[rgba(0,0,0,0.45)]"></div>
        <div className="absolute inset-0 flex flex-col justify-between p-10 text-white">
          <div className="flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
            <span className="h-8 w-8 flex items-center justify-center rounded-full bg-white/20">T</span>
            <span>TaskFlow</span>
          </div>

          <div className="max-w-xl">
            <p className="uppercase tracking-[0.3em] text-sm text-blue-200/80">Productivity platform</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Elevate your productivity.
            </h1>
            <p className="mt-4 text-base leading-7 text-white/80">
              The complete task management experience for modern teams, with clear priorities, effortless planning, and reliable progress tracking.
            </p>
          </div>
        </div>
     </div>
    </main>
    </>
  );
}