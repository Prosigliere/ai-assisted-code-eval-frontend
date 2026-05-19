import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { z } from 'zod';
import { useLogin } from '@/api/generated';
import type { loginResponseSuccess } from '@/api/generated';
import { useAuth } from '@/lib/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { handleFormError } from '@/lib/form-errors';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginPage() {
  useDocumentTitle('Login');
  const navigate = useNavigate();
  const { login: storeToken } = useAuth();
  const loginMutation = useLogin();

  const form = useForm<LoginFormValues>({
    resolver: standardSchemaResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(
      { data: values },
      {
        onSuccess: (res) => {
          const success = res as loginResponseSuccess;
          storeToken(success.data.accessToken);
          void navigate({ to: '/challenges' });
        },
        onError: (err) => {
          handleFormError(err, { form, toastPrefix: 'Login failed' });
        },
      },
    );
  };

  return (
    <main
      id="main-content"
      className="flex min-h-screen items-center justify-center bg-bg p-4"
    >
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-fg">Sign in</h1>
          <p className="mt-1 text-sm text-fg-muted">
            Enter your credentials to continue
          </p>
        </div>

        <form
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e);
          }}
          className="space-y-4"
        >
          <Field label="Email" error={errors.email?.message}>
            <Input
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register('email')}
            />
          </Field>

          <Field label="Password" error={errors.password?.message}>
            <Input
              type="password"
              placeholder="********"
              autoComplete="current-password"
              {...register('password')}
            />
          </Field>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending && <MiniSpinner />}
            Sign in
          </Button>
        </form>

        <p className="text-center text-sm text-fg-muted">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-primary hover:underline">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}

export const Route = createFileRoute('/login')({
  component: LoginPage,
});
