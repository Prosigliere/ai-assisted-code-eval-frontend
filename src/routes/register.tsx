import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { standardSchemaResolver } from '@hookform/resolvers/standard-schema';
import { z } from 'zod';
import { useRegister } from '@/api/generated';
import type { registerResponseSuccess } from '@/api/generated';
import { useAuth } from '@/lib/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { handleFormError } from '@/lib/form-errors';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

const registerSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

function RegisterPage() {
  useDocumentTitle('Register');
  const navigate = useNavigate();
  const { login: storeToken } = useAuth();
  const registerMutation = useRegister();

  const form = useForm<RegisterFormValues>({
    resolver: standardSchemaResolver(registerSchema),
    defaultValues: { email: '', username: '', password: '' },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = (values: RegisterFormValues) => {
    registerMutation.mutate(
      { data: values },
      {
        onSuccess: (res) => {
          const success = res as registerResponseSuccess;
          storeToken(success.data.accessToken);
          void navigate({ to: '/challenges' });
        },
        onError: (err) => {
          handleFormError(err, { form, toastPrefix: 'Registration failed' });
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
          <h1 className="text-2xl font-bold text-fg">Create an account</h1>
          <p className="mt-1 text-sm text-fg-muted">
            Register to start evaluating challenges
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

          <Field label="Username" error={errors.username?.message}>
            <Input
              type="text"
              placeholder="johndoe"
              autoComplete="username"
              {...register('username')}
            />
          </Field>

          <Field label="Password" error={errors.password?.message}>
            <Input
              type="password"
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              {...register('password')}
            />
          </Field>

          <Button
            type="submit"
            variant="primary"
            className="w-full"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending && <MiniSpinner />}
            Create account
          </Button>
        </form>

        <p className="text-center text-sm text-fg-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

export const Route = createFileRoute('/register')({
  component: RegisterPage,
});
