import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type LoginFormValues, loginSchema } from '../schemas/AuthSchema';
import useAuth from '../hooks/useAuth';
import { ApiError } from '@/shared/api/apiClient';
import FormInput from './FormInput';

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
    <form
      className="bg-surface border-foreground/10 flex flex-col gap-5 rounded-lg border p-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormInput
        label="Email"
        type="email"
        register={register('email')}
        error={errors.email?.message}
      />

      <FormInput
        type="password"
        label="Password"
        register={register('password')}
        error={errors.password?.message}
      />

      {errors.root && <span className="text-danger">{errors.root.message}</span>}
      <button
        className="bg-primary text-background disabled:bg-primary/10 disabled:text-foreground rounded-md px-4 py-2.5"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Logging In' : 'Log In'}
      </button>
    </form>
  );
}
