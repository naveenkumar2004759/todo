import Link from "next/link";
import { Mail, Lock, ArrowRight, CheckCircle2, LayoutDashboard } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen flex bg-white text-slate-900">
      {/* Left Column: Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 lg:flex-none lg:w-[500px] xl:w-[600px] lg:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">TaskFlow</span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">Please enter your details to sign in.</p>

          <div className="mt-10">
            <form className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email address
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">Demo Tip: Use john@example.com / 12345678</p>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
                  <button type="button" className="text-sm font-medium text-blue-600 hover:text-blue-500">
                    Forgot password?
                  </button>
                </div>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="block w-full pl-10 pr-10 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                  <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600">
                    <span className="sr-only">Show password</span>
                    👁️
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input id="remember" type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600" />
                <label htmlFor="remember" className="text-sm text-slate-600">
                  Keep me logged in
                </label>
              </div>

              <button
                type="submit"
                className="flex w-full justify-center items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all"
              >
                Log In <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-sm font-medium leading-6">
                  <span className="bg-white px-6 text-slate-500">Or continue with</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition-all">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-xs font-bold text-slate-600">G</span>
                  Google
                </button>
                <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50 transition-all">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-xs font-bold text-slate-600">F</span>
                  Facebook
                </button>
              </div>
            </div>

            <p className="mt-10 text-center text-sm text-slate-500">
              New to TaskFlow?{' '}
              <Link href="/register" className="font-semibold leading-6 text-blue-600 hover:text-blue-500">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Decorative */}
      <div className="hidden lg:block relative flex-1 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-white"></div>
        <div className="absolute inset-0 object-cover w-full h-full">
          <div className="absolute inset-0 flex items-center justify-center p-24">
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              
              <div className="relative h-full flex flex-col justify-center gap-8">
                <div className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white transform -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <CheckCircle2 className="h-10 w-10 text-blue-600" />
                    <div>
                      <div className="h-3 w-28 bg-slate-200 rounded-full"></div>
                      <div className="h-2 w-20 bg-slate-100 rounded-full mt-3"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-4/5 bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-5/6 bg-slate-100 rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white transform translate-x-12 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                       <div className="h-4 w-4 bg-indigo-600 rounded-full"></div>
                    </div>
                    <div>
                      <div className="h-3 w-32 bg-slate-200 rounded-full"></div>
                      <div className="h-2 w-24 bg-slate-100 rounded-full mt-3"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-3/4 bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-4/5 bg-slate-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
