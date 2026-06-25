import React from 'react';
import Link from 'next/link';
import { CheckCircle2, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import LoginForm from './LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen flex bg-[var(--background)] text-[var(--foreground)]">
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 lg:flex-none lg:w-[500px] xl:w-[600px] lg:px-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeInOut' }} className="mx-auto w-full max-w-sm lg:w-96">
          <div className="flex items-center gap-3 mb-8" >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[var(--foreground)]">TaskFlow</span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Welcome back</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">Please enter your details to sign in.</p>

          <div className="mt-10">
            <LoginForm />
            <div className="mt-10 text-center text-sm text-[var(--muted)]">
              New to TaskFlow?{' '}
              <Link href="/register" className="font-semibold leading-6 text-blue-600 hover:text-blue-500">
                Create an account
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hidden lg:block relative flex-1 bg-[var(--surface)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-200 via-[var(--surface)] to-[var(--surface)]"></div>
        <div className="absolute inset-0 object-cover w-full h-full">
          <div className="absolute inset-0 flex items-center justify-center p-24">
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="relative h-full flex flex-col justify-center gap-8">
                <motion.div initial={{ opacity: 0, x: 50, rotate: -10 }} animate={{ opacity: 1, x: 0, rotate: -6 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 1, 0.5, 1] }} className="bg-[color:var(--card)] backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[color:var(--card-border)] transform -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <CheckCircle2 className="h-10 w-10 text-blue-600" />
                    <div>
                      <div className="h-3 w-28 bg-[color:var(--border)] rounded-full"></div>
                      <div className="h-2 w-20 bg-[color:var(--input-bg)] rounded-full mt-3"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-[color:var(--input-bg)] rounded-full"></div>
                    <div className="h-2 w-4/5 bg-[color:var(--input-bg)] rounded-full"></div>
                    <div className="h-2 w-5/6 bg-[color:var(--input-bg)] rounded-full"></div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -50, rotate: 10 }} animate={{ opacity: 1, x: 0, rotate: 3 }} transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 1, 0.5, 1] }} className="bg-[color:var(--card)] backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[color:var(--card-border)] transform translate-x-12 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                      <div className="h-4 w-4 bg-indigo-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="h-3 w-32 bg-[color:var(--border)] rounded-full"></div>
                      <div className="h-2 w-24 bg-[color:var(--input-bg)] rounded-full mt-3"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-[color:var(--input-bg)] rounded-full"></div>
                    <div className="h-2 w-3/4 bg-[color:var(--input-bg)] rounded-full"></div>
                    <div className="h-2 w-4/5 bg-[color:var(--input-bg)] rounded-full"></div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
