import { useState } from 'react';
import { LoginForm, RegisterForm } from '@/features/auth';

export default function AuthScreen() {
  const [isLogIn, setIsLogIn] = useState<boolean>(true);

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-6 pt-[10dvh]">
      <h1 className="text-primary mb-2">Chat Self-Hosted</h1>
      <h2 className="mb-8 text-2xl font-bold">
        {isLogIn ? 'Welcome back!' : 'Create your account'}
      </h2>
      <div className="bg-surface border-foreground/10 mb-6 rounded-lg border">
        <button
          type="button"
          role="tab"
          onClick={() => setIsLogIn(true)}
          className={
            'w-[50%] cursor-pointer rounded-l-lg py-2 ' +
            (isLogIn ? 'bg-background' : 'text-foreground/60')
          }
        >
          Log In
        </button>
        <button
          type="button"
          onClick={() => setIsLogIn(false)}
          className={
            'w-[50%] cursor-pointer rounded-r-lg py-2 ' +
            (!isLogIn ? 'bg-background' : 'text-foreground/60')
          }
        >
          Sign Up
        </button>
      </div>
      {isLogIn ? <LoginForm /> : <RegisterForm />}
    </div>
  );
}
