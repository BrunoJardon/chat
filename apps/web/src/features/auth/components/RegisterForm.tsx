import { useForm } from 'react-hook-form';
import useAuth from '../hooks/useAuth';
import { type RegisterFormValues, registerSchema } from '../schemas/AuthSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { ApiError } from '@/shared/api/apiClient';
import FormInput from './FormInput';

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
    <form
      className="bg-surface border-foreground/10 flex flex-col gap-5 rounded-lg border p-6"
      onSubmit={handleSubmit(onSubmit)}
    >
      <FormInput label="Name" register={register('name')} error={errors.name?.message} />

      <FormInput
        label="Email"
        type="email"
        register={register('email')}
        error={errors.email?.message}
      />

      <FormInput
        type="password"
        label="Password"
        hint="Min 8 characters"
        register={register('password')}
        error={errors.password?.message}
      />

      <FormInput
        type="password"
        label="Confirm password"
        register={register('confirmPassword')}
        error={errors.confirmPassword?.message}
      />

      {errors.root && <span className="text-danger">{errors.root.message}</span>}
      <button
        className="bg-primary text-background disabled:bg-primary/10 disabled:text-foreground rounded-md px-4 py-2.5"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Creating' : 'Create'}
      </button>
    </form>
  );
}
