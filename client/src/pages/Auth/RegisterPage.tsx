import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';

import { registerSchema, type RegisterForm } from '@/features/auth/model/register.schema';

import { useRegister } from '@/features/auth/api/useRegister';

export function RegisterPage() {
  const navigate = useNavigate();

  const registerMutation = useRegister();

  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterForm) {
    setServerError('');

    try {
      await registerMutation.mutateAsync(data);

      navigate('/login');
    } catch {
      setServerError('Не удалось создать аккаунт');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h1 className="mb-2 text-3xl font-bold">TaskFlow</h1>

        <p className="mb-8 text-slate-500">Создайте новый аккаунт</p>

        <div className="space-y-5">
          <div>
            <Input placeholder="Имя" {...register('firstName')} />

            {errors.firstName && (
              <p className="mt-1 text-sm text-red-500">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <Input placeholder="Фамилия (необязательно)" {...register('lastName')} />
          </div>

          <div>
            <Input placeholder="Email" {...register('email')} />

            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <Input type="password" placeholder="Пароль" {...register('password')} />

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {serverError && <p className="text-sm text-red-500">{serverError}</p>}

          <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? 'Создаем...' : 'Создать аккаунт'}
          </Button>

          <div className="pt-2 text-center text-sm text-slate-500">
            Уже есть аккаунт?{' '}
            <Link to="/login" className="font-semibold text-slate-900 hover:underline">
              Войти
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
