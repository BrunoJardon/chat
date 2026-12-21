import type { UseFormRegisterReturn } from 'react-hook-form';

type FormInputProps = {
  label: string;
  type?: 'text' | 'email' | 'password';
  hint?: string;
  register: UseFormRegisterReturn;
  error: string | undefined;
};

export default function FormInput({
  label,
  type = 'text',
  hint,
  register,
  error,
}: FormInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={register.name}>{label}</label>
      <input
        className="bg-background border-foreground/10 rounded-lg border px-3 py-2.5"
        type={type}
        id={register.name}
        {...register}
      />
      {hint && !error && <span className="text-foreground/60 text-sm">{hint}</span>}
      {error && <span className="text-danger text-sm">{error}</span>}
    </div>
  );
}
