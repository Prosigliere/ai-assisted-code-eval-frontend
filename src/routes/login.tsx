import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import { useSignInWithGoogle } from '@/api/generated';
import { ApiError } from '@/api/custom-fetch';
import { useAuth } from '@/lib/useAuth';
import {
  SocialSignInButton,
  SocialSignInProvider,
} from '@/lib/auth/social-sign-in';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MiniSpinner } from '@/components/ui/mini-spinner';
import { ThemeToggle } from '@/components/theme-toggle';
import { useDocumentTitle } from '@/lib/useDocumentTitle';

const APP_NAME = 'AI Assisted Code Eval';
const GENERIC_SIGN_IN_ERROR = 'Please try again or contact an administrator.';

function LoginPage() {
  useDocumentTitle('Sign in');
  const navigate = useNavigate();
  const { login: storeToken } = useAuth();
  const signInMutation = useSignInWithGoogle();

  const handleCredential = (credential: string) => {
    signInMutation.mutate(
      { data: { credential } },
      {
        onSuccess: (res) => {
          if (res.status !== 200) return;
          storeToken(res.data.accessToken);
          void navigate({ to: '/challenges' });
        },
        onError: (err) => {
          toast.error('Sign in failed', {
            description:
              err instanceof ApiError && err.message
                ? err.message
                : GENERIC_SIGN_IN_ERROR,
          });
        },
      },
    );
  };

  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center bg-bg p-4"
    >
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1.5 text-center">
          <CardTitle className="text-[30px] leading-tight font-bold tracking-tight text-fg">
            {APP_NAME}
          </CardTitle>
          <p className="text-sm text-fg-muted">Sign in to {APP_NAME}</p>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <SocialSignInProvider>
            {signInMutation.isPending ? (
              <div className="flex h-11 items-center gap-2 text-sm text-fg-muted">
                <MiniSpinner />
                Signing you in…
              </div>
            ) : (
              <SocialSignInButton
                onCredential={handleCredential}
                onError={(error) => toast.error(error.message)}
              />
            )}
          </SocialSignInProvider>
        </CardContent>
      </Card>
    </main>
  );
}

export const Route = createFileRoute('/login')({
  component: LoginPage,
});
