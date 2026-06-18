import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  Lock,
  ShieldCheck,
  ArrowRight,
  Loader2,
  CheckCircle2,
  LayoutDashboard
} from 'lucide-react';

export default function RegisterForm({
  onSuccess,
  onNavigateToLogin
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const isMinLength = password.length >= 8;
  const isMatching =
    password === confirmPassword &&
    confirmPassword.length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isMinLength) {
      setErrorMsg(
        'Password must be at least 8 characters long'
      );
      return;
    }

    if (!isMatching) {
      setErrorMsg('Passwords do not match');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      try {
        const existingUsersRaw =
          localStorage.getItem('taskflow_users') || '[]';

        const existingUsers =
          JSON.parse(existingUsersRaw);

        const userExists = existingUsers.some(
          (u) =>
            u.email.toLowerCase() ===
            email.toLowerCase()
        );

        if (userExists) {
          setErrorMsg(
            'An account with this email already exists.'
          );
          setIsSubmitting(false);
          return;
        }

        const newUser = {
          name,
          email,
          password
        };

        existingUsers.push(newUser);

        localStorage.setItem(
          'taskflow_users',
          JSON.stringify(existingUsers)
        );

        setIsSuccess(true);

        setTimeout(() => {
          onSuccess({ name, email });
        }, 1200);
      } catch {
        setErrorMsg(
          'An error occurred. Please try again.'
        );
        setIsSubmitting(false);
      }
    }, 1500);
  };

  return (
    <main className="min-h-screen flex bg-white text-slate-900">
      {/* Left Column: Form */}
      <div className="flex-1 flex flex-col justify-center px-4 py-12 sm:px-12 lg:flex-none lg:w-[500px] xl:w-[600px] lg:px-24 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="mx-auto w-full max-w-sm lg:w-96"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">TaskFlow</span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Create an account</h2>
          <p className="mt-2 text-sm text-slate-500">Fill in the details below to get started.</p>

          <div className="mt-10">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                  Full name
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>
 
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
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>
 
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Password</label>
                  <div className="mt-2 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
 
                <div>
                  <label className="block text-sm font-medium text-slate-700">Confirm</label>
                  <div className="mt-2 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <ShieldCheck className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>
 
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-sm text-slate-600">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className={isMinLength ? 'text-green-500' : 'text-slate-300'} size={16} />
                  <span>Minimum 8 characters long</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={isMatching ? 'text-green-500' : 'text-slate-300'} size={16} />
                  <span>Passwords must match</span>
                </div>
              </div>
 
              {errorMsg && (
                <p role="alert" className="text-sm text-red-500">{errorMsg}</p>
              )}
 
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full justify-center items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    Creating account...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Account created
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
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
                  GitHub
                </button>
              </div>
            </div>
 
            <p className="mt-10 text-center text-sm text-slate-500">
              Already have an account?{' '}
              <button
                onClick={onNavigateToLogin}
                className="font-semibold leading-6 text-blue-600 hover:text-blue-500"
                type="button"
              >
                Sign in
              </button>
            </p>
          </div>
        </motion.div>
      </div>
 
      {/* Right Column: Decorative */}
      <div className="hidden lg:block relative flex-1 bg-slate-50 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-white"></div>
        <div className="absolute inset-0 object-cover w-full h-full">
          <div className="absolute inset-0 flex items-center justify-center p-24">
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              
              <div className="relative h-full flex flex-col justify-center gap-8">
                <div className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white transform translate-x-4 -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="h-3 w-32 bg-slate-200 rounded-full"></div>
                        <div className="h-2 w-24 bg-slate-100 rounded-full mt-3"></div>
                      </div>
                    </div>
                    <div className="h-6 w-16 bg-blue-50 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-5/6 bg-slate-100 rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-white/60 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white transform -translate-x-8 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <ShieldCheck className="h-10 w-10 text-indigo-600" />
                    <div>
                      <div className="h-3 w-28 bg-slate-200 rounded-full"></div>
                      <div className="h-2 w-20 bg-slate-100 rounded-full mt-3"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-100 rounded-full"></div>
                    <div className="h-2 w-4/5 bg-slate-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      {/* Success Modal */}
      {isSuccess && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl border border-slate-100"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-6">
              <CheckCircle2 className="text-green-600 h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900">Account created</h3>
            <p className="mt-2 text-sm text-slate-500">Your account has been created successfully.</p>
            <div className="mt-8">
              <button
                onClick={() => onSuccess({ name, email })}
                className="flex w-full justify-center items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all"
              >
                Continue to Dashboard
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}