import { useState } from 'react';
import { LoginForm, RegisterForm } from '@/features/auth';

export default function AuthScreen() {
  const [isLogIn, setIsLogIn] = useState<boolean>(true);

  return (
    <>
      <h2 className="text-center">{isLogIn ? 'Log In' : 'Sign Up'}</h2>
      <div className="m-auto w-64">{isLogIn ? <LoginForm /> : <RegisterForm />}</div>
      <p>
        {isLogIn ? (
          <>
            Don&apos;t have an account?{' '}
            <button type="button" onClick={() => setIsLogIn(false)}>
              Sign Up
            </button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <button type="button" onClick={() => setIsLogIn(true)}>
              Log In
            </button>
          </>
        )}
      </p>
    </>
  );
}
