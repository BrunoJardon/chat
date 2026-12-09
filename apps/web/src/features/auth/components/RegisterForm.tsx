import { useForm } from 'react-hook-form';
import useAuth from '../hooks/useAuth';
import { type RegisterFormValues, registerSchema } from '../schemas/AuthSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { ApiError } from '@/shared/api/apiClient';

export default function RegisterForm() {
  const { signUp } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  // confirmPassword isnt needed for register
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = async ({ confirmPassword, ...payload }: RegisterFormValues) => {
    try {
      await signUp(payload);
    } catch (error) {
      setError('root', {
        message: error instanceof ApiError ? error.message : 'Something went wrong',
      });
    }
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
      <input type="text" {...register('name')} placeholder="Name/Alias" />
      {errors.name && <span>{errors.name.message}</span>}

      <input {...register('email')} placeholder="Email" />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register('password')} placeholder="Password" />
      {errors.password && <span>{errors.password.message}</span>}

      <input
        type="password"
        {...register('confirmPassword')}
        placeholder="Confirm password"
      />
      {errors.confirmPassword && <span>{errors.confirmPassword?.message}</span>}

      {errors.root && <span>{errors.root.message}</span>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing Up' : 'Sign Up'}
      </button>
    </form>
  );
}
