import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
  const formVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.06
      }
    }
  };

  const fieldVariant = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: 'easeOut' } }
  };

  const buttonHover = { scale: 1.02 };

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

  const handleSubmit = async (e) => {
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

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data?.error || 'An error occurred. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setIsSuccess(true);
      setTimeout(() => {
        onSuccess({ name, email });
      }, 1200);
    } catch (error) {
      console.error(error);
      setErrorMsg('An error occurred. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen flex bg-[var(--background)] text-[var(--foreground)]">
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
            <span className="text-2xl font-bold tracking-tight text-[var(--foreground)]">TaskFlow</span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">Create an account</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">Fill in the details below to get started.</p>

          <div className="mt-10">
            <motion.form onSubmit={handleSubmit} variants={formVariants} initial="hidden" animate="show" className="space-y-6" noValidate>
              <motion.div variants={fieldVariant}>
                <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)]/80">
                  Full name
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-[var(--muted)]" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 bg-[var(--input-bg)] border border-[color:var(--input-border)] rounded-xl text-sm text-[var(--foreground)] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </motion.div>
 
              <motion.div variants={fieldVariant}>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)]/80">
                  Email address
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-[var(--muted)]" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="block w-full pl-10 pr-3 py-2.5 bg-[var(--input-bg)] border border-[color:var(--input-border)] rounded-xl text-sm text-[var(--foreground)] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </motion.div>
 
              <motion.div variants={fieldVariant} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div variants={fieldVariant}>
                  <label className="block text-sm font-medium text-[var(--foreground)]/80">Password</label>
                  <div className="mt-2 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-[var(--muted)]" />
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="block w-full pl-10 pr-3 py-2.5 bg-[var(--input-bg)] border border-[color:var(--input-border)] rounded-xl text-sm text-[var(--foreground)] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                </motion.div>

                <motion.div variants={fieldVariant}>
                  <label className="block text-sm font-medium text-[var(--foreground)]/80">Confirm</label>
                  <div className="mt-2 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <ShieldCheck className="h-5 w-5 text-[var(--muted)]" />
                    </div>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="block w-full pl-10 pr-3 py-2.5 bg-[var(--input-bg)] border border-[color:var(--input-border)] rounded-xl text-sm text-[var(--foreground)] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                    />
                  </div>
                </motion.div>
              </motion.div>
 
              <motion.div variants={fieldVariant} className="bg-[var(--surface)] border border-[color:var(--border)] rounded-xl p-4 text-sm text-[var(--muted)]">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className={isMinLength ? 'text-green-500' : 'text-[var(--border)]'} size={16} />
                  <span>Minimum 8 characters long</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={isMatching ? 'text-green-500' : 'text-[var(--border)]'} size={16} />
                  <span>Passwords must match</span>
                </div>
              </motion.div>
 
              {errorMsg && (
                <motion.p role="alert" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-red-500">{errorMsg}</motion.p>
              )}
 
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={buttonHover}
                whileTap={{ scale: 0.98 }}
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
              </motion.button>
              </motion.form>
 
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-[color:var(--border)]" />
                </div>
                <div className="relative flex justify-center text-sm font-medium leading-6">
                  <span className="bg-[var(--surface)] px-6 text-[var(--muted)]">Or continue with</span>
                </div>
              </div>
 
              <div className="mt-6 grid grid-cols-2 gap-4">
                <motion.button whileHover={buttonHover} whileTap={{ scale: 0.98 }} className="flex w-full items-center justify-center gap-3 rounded-xl border border-[color:var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm font-semibold text-[var(--foreground)] shadow-sm hover:bg-[var(--input-bg)] transition-all">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-[var(--input-bg)] text-xs font-bold text-[var(--muted)]">G</span>
                  Google
                </motion.button>
                <motion.button whileHover={buttonHover} whileTap={{ scale: 0.98 }} className="flex w-full items-center justify-center gap-3 rounded-xl border border-[color:var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm font-semibold text-[var(--foreground)] shadow-sm hover:bg-[var(--input-bg)] transition-all">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-[var(--input-bg)] text-xs font-bold text-[var(--muted)]">F</span>
                  GitHub
                </motion.button>
              </div>
            </div>
 
            <p className="mt-10 text-center text-sm text-[var(--muted)]">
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
      <div className="hidden lg:block relative flex-1 bg-[var(--surface)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-[var(--surface)] to-[var(--surface)]"></div>
        <div className="absolute inset-0 object-cover w-full h-full">
          <div className="absolute inset-0 flex items-center justify-center p-24">
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
              
              <div className="relative h-full flex flex-col justify-center gap-8">
                <motion.div initial={{ opacity: 0, x: 50, rotate: -10 }} animate={{ opacity: 1, x: 0, rotate: -3 }} transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 1, 0.5, 1] }} className="bg-[color:var(--card)] backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[color:var(--card-border)] transform translate-x-4 -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <User className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="h-3 w-32 bg-slate-200 rounded-full"></div>
                        <div className="h-2 w-24 bg-[color:var(--input-bg)] rounded-full mt-3"></div>
                      </div>
                    </div>
                    <div className="h-6 w-16 bg-blue-50 rounded-full"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-[color:var(--input-bg)] rounded-full"></div>
                    <div className="h-2 w-5/6 bg-[color:var(--input-bg)] rounded-full"></div>
                  </div>
                </motion.div>
                
                <motion.div initial={{ opacity: 0, x: -50, rotate: 10 }} animate={{ opacity: 1, x: 0, rotate: 3 }} transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 1, 0.5, 1] }} className="bg-[color:var(--card)] backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[color:var(--card-border)] transform -translate-x-8 rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-500">
                  <div className="flex items-center gap-4 mb-6">
                    <ShieldCheck className="h-10 w-10 text-indigo-600" />
                    <div>
                      <div className="h-3 w-28 bg-slate-200 rounded-full"></div>
                      <div className="h-2 w-20 bg-[color:var(--input-bg)] rounded-full mt-3"></div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-[color:var(--input-bg)] rounded-full"></div>
                    <div className="h-2 w-4/5 bg-[color:var(--input-bg)] rounded-full"></div>
                  </div>
                </motion.div>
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
            className="bg-[var(--surface)] rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl border border-[color:var(--border)]"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-6">
              <CheckCircle2 className="text-green-600 h-8 w-8" />
            </div>
            <h3 className="text-xl font-semibold text-[var(--foreground)]">Account created</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">Your account has been created successfully.</p>
            <div className="mt-8">
              <button
                onClick={() => onSuccess({ name, email })}
                className="flex w-full justify-center items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all"
              >
                Continue to login
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}