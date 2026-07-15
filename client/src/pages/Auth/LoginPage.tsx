import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { setAccessToken } from '@/shared/lib/token';

import { loginSchema, type LoginForm } from '@/features/auth/model/login.schema';

import { useLogin } from '@/features/auth/api/useLogin';

export function LoginPage() {
  const navigate = useNavigate();

  const loginMutation = useLogin();

  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginForm) {
    setServerError('');

    try {
      const result = await loginMutation.mutateAsync(data);

      setAccessToken(result.accessToken);

      navigate('/');
    } catch {
      setServerError('Неверный email или пароль');
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h1 className="mb-2 text-3xl font-bold">TaskFlow</h1>

        <p className="mb-8 text-slate-500">Войдите в свой аккаунт</p>

        <div className="space-y-5">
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

          <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? 'Входим...' : 'Войти'}
          </Button>

          <div className="pt-2 text-center text-sm text-slate-500">
            Нет аккаунта?{' '}
            <Link
              to="/register"
              className="font-semibold text-slate-900 transition-colors hover:text-slate-700 hover:underline"
            >
              Зарегистрироваться
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
