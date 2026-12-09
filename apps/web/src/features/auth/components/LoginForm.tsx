import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type LoginFormValues, loginSchema } from '../schemas/AuthSchema';
import useAuth from '../hooks/useAuth';
import { ApiError } from '@/shared/api/apiClient';

export default function LoginForm() {
  const { logIn } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await logIn(data);
    } catch (error) {
      setError('root', {
        message: error instanceof ApiError ? error.message : 'Something went wrong',
      });
    }
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} placeholder="Email" />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register('password')} placeholder="Password" />
      {errors.password && <span>{errors.password.message}</span>}

      {errors.root && <span>{errors.root.message}</span>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging In' : 'Log In'}
      </button>
    </form>
  );
}
