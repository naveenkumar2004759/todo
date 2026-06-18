import React from 'react';
import { useRouter } from 'next/router';
import RegisterForm from './Caccount';

export default function RegisterPage() {
  const router = useRouter();

  const handleSuccess = () => {
    router.push('/');
  };

  const handleNavigateToLogin = () => {
    router.push('/login');
  };

  return (
    <RegisterForm
      onSuccess={handleSuccess}
      onNavigateToLogin={handleNavigateToLogin}
    />
  );
}
