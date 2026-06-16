import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  Lock,
  ShieldCheck,
  ArrowRight,
  Loader2,
  CheckCircle2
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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          ease: 'easeInOut'
        }}
        className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 relative"
      >
        <h2 className="text-3xl font-bold mb-2 text-gray-900">
          Create your account
        </h2>
        <p className="text-sm text-gray-500 mb-6">Fill in the details below to get started</p>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="text-xs font-semibold text-gray-600 mb-1 block">FULL NAME</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <User size={18} />
              </span>
              <input
                id="name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                aria-label="Full name"
                required
                className="w-full pl-10 pr-3 py-3 border rounded-lg bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="text-xs font-semibold text-gray-600 mb-1 block">EMAIL ADDRESS</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Mail size={18} />
              </span>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                aria-label="Email address"
                required
                className="w-full pl-10 pr-3 py-3 border rounded-lg bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            <p className="mt-2 text-xs text-gray-400">We'll never share your email with anyone else.</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">PASSWORD</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={18} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-3 border rounded-lg bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">CONFIRM</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <ShieldCheck size={18} />
                </span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3 py-3 border rounded-lg bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded p-4 text-sm text-gray-600">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className={isMinLength ? 'text-green-500' : 'text-gray-300'} size={16} aria-hidden />
              <span className="sr-only">Password length status</span>
              <span>Minimum 8 characters long</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className={isMatching ? 'text-green-500' : 'text-gray-300'} size={16} aria-hidden />
              <span className="sr-only">Password match status</span>
              <span>Passwords must match</span>
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-sm text-red-500">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 transition-colors"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={18} aria-hidden />
                Submitting...
              </>
            ) : isSuccess ? (
              <>
                <CheckCircle2 size={18} aria-hidden />
                Account created
              </>
            ) : (
              <>
                Create Account
                <ArrowRight size={18} aria-hidden />
              </>
            )}
          </button>
        </form>

        {isSuccess && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 w-full max-w-sm text-center shadow-2xl">
              <CheckCircle2 className="mx-auto text-green-500" size={48} />
              <h3 className="mt-4 text-xl font-semibold">Account created</h3>
              <p className="mt-2 text-sm text-gray-600">Your account has been created successfully.</p>
              <div className="mt-6">
                <button
                  onClick={() => onSuccess({ name, email })}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="my-6 flex items-center">
          <div className="flex-1 h-px bg-gray-200" />
          <div className="px-3 text-xs uppercase text-gray-400">or continue with</div>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="py-3 border rounded-lg flex items-center justify-center gap-2">
            <span className="text-sm">Google</span>
          </button>
          <button className="py-3 border rounded-lg flex items-center justify-center gap-2">
            <span className="text-sm">GitHub</span>
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <button
            onClick={onNavigateToLogin}
            className="text-blue-600 font-medium hover:underline"
            type="button"
          >
            Sign in
          </button>
        </div>
      </motion.div>
    </div>
  );
}