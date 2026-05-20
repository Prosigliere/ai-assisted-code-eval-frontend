import type { ReactNode } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { GOOGLE_CLIENT_ID } from '@/lib/env';

export function SocialSignInProvider({ children }: { children: ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      {children}
    </GoogleOAuthProvider>
  );
}

export interface SocialSignInButtonProps {
  onCredential: (credential: string) => void;
  onError: (error: Error) => void;
}

export function SocialSignInButton({
  onCredential,
  onError,
}: SocialSignInButtonProps) {
  return (
    <GoogleLogin
      shape="pill"
      size="large"
      theme="filled_blue"
      text="signin_with"
      width="320"
      onSuccess={(res) => {
        if (res.credential) {
          onCredential(res.credential);
        } else {
          onError(new Error('Google sign-in returned no credential'));
        }
      }}
      onError={() => {
        onError(new Error('Google sign-in was cancelled or failed'));
      }}
    />
  );
}
