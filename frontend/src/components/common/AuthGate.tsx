import React, { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { getSupabaseClient } from '../../lib/supabase';

interface AuthGateProps {
  open: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export function AuthGate({ open, onClose, initialMode = 'signin' }: AuthGateProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const GoogleIcon = () => (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 24 24"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.81-.07-1.59-.2-2.35H12v4.45h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.74z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.88-3.01c-1.08.72-2.46 1.15-4.05 1.15-3.12 0-5.77-2.1-6.72-4.92H1.3v3.09A11.997 11.997 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.32A7.2 7.2 0 0 1 4.9 12c0-.81.14-1.59.38-2.32V6.59H1.3A11.99 11.99 0 0 0 0 12c0 1.93.46 3.75 1.3 5.41l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A11.997 11.997 0 0 0 1.3 6.59l3.98 3.09C6.23 6.86 8.88 4.76 12 4.76z"
      />
    </svg>
  );

  const GitHubIcon = () => (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      viewBox="0 0 24 24"
    >
      <path
        fill="#181717"
        d="M12 2.1c-5.47 0-9.9 4.44-9.9 9.91 0 4.37 2.86 8.08 6.82 9.38.5.1.68-.22.68-.48 0-.24-.01-.86-.01-1.69-2.77.61-3.35-1.34-3.35-1.34-.46-1.17-1.12-1.48-1.12-1.48-.92-.63.07-.62.07-.62 1.02.07 1.56 1.05 1.56 1.05.9 1.55 2.37 1.1 2.95.84.09-.66.35-1.1.64-1.35-2.21-.25-4.54-1.1-4.54-4.92 0-1.09.39-1.98 1.03-2.67-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.58 1.03 2.67 0 3.83-2.34 4.66-4.56 4.91.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .26.18.58.69.48 3.96-1.3 6.81-5.01 6.81-9.38 0-5.47-4.43-9.91-9.9-9.91z"
      />
    </svg>
  );

  useEffect(() => {
    if (!open) return;
    setMode(initialMode);
    setMessage(null);
    setSuccessMessage(null);
    setFieldErrors({});
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  }, [open, initialMode]);

  const isSignUp = mode === 'signup';

  const validatePassword = (value: string) => {
    if (value.length < 8) return 'Password must be at least 8 characters.';
    if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
      return 'Password must include a letter and a number.';
    }
    return null;
  };

  const validateEmail = (value: string) => {
    if (!value.trim()) return 'Enter your email.';
    const normalized = value.trim();
    const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailPattern.test(normalized)) return 'Enter a valid email address.';
    return null;
  };

  const handleOAuth = async (provider: 'google' | 'github') => {
    setIsBusy(true);
    setMessage(null);
    setSuccessMessage(null);
    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.signInWithOAuth({ provider });
      if (error) {
        setMessage(error.message);
      }
    } catch (err) {
      setMessage('Supabase is not configured yet.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleEmailAuth = async () => {
    const nextErrors: { email?: string; password?: string; confirmPassword?: string } = {};
    const emailError = validateEmail(email);
    if (emailError) nextErrors.email = emailError;
    if (!password) {
      nextErrors.password = 'Enter your password.';
    } else if (isSignUp) {
      const passwordError = validatePassword(password);
      if (passwordError) nextErrors.password = passwordError;
    }
    if (isSignUp && password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage(null);
      return;
    }
    setIsBusy(true);
    setMessage(null);
    setSuccessMessage(null);
    try {
      const supabase = getSupabaseClient();
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) {
          setMessage(error.message);
        } else {
          setSuccessMessage('Check your email to confirm your account.');
          setPassword('');
          setConfirmPassword('');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setMessage(error.message);
        }
      }
    } catch (err) {
      setMessage('Supabase is not configured yet.');
    } finally {
      setIsBusy(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate/40 px-6">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-card">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Account</p>
            <h3 className="mt-2 font-display text-2xl text-ink">
              {isSignUp ? 'Create your account' : 'Sign in to save and export'}
            </h3>
          </div>
          <button className="text-slate/60 hover:text-ink" onClick={onClose}>
            Close
          </button>
        </div>

        {isSignUp ? (
          <>
            <p className="mt-4 text-sm text-slate/70">
              Create an account with email or OAuth to save drafts, export documents, and track
              applications.
            </p>
            <div className="mt-4 space-y-3">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Email</p>
                <Input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                />
                {fieldErrors.email ? (
                  <p className="text-xs text-coral">{fieldErrors.email}</p>
                ) : successMessage ? (
                  <p className="text-xs text-jade">{successMessage}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Password</p>
                <Input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                />
                <p className="text-xs text-slate/50">Use at least 8 characters with a letter + number.</p>
                {fieldErrors.password ? (
                  <p className="text-xs text-coral">{fieldErrors.password}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Confirm password</p>
                <Input
                  type="password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }}
                />
                {fieldErrors.confirmPassword ? (
                  <p className="text-xs text-coral">{fieldErrors.confirmPassword}</p>
                ) : null}
              </div>
              <Button variant="secondary" className="w-full" onClick={handleEmailAuth} disabled={isBusy}>
                Create account
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs text-slate/50">
              <span className="h-px flex-1 bg-mist" />
              <span>or continue with</span>
              <span className="h-px flex-1 bg-mist" />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => handleOAuth('google')} disabled={isBusy}>
                <GoogleIcon />
                Continue with Google
              </Button>
              <Button variant="outline" onClick={() => handleOAuth('github')} disabled={isBusy}>
                <GitHubIcon />
                Continue with GitHub
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="mt-4 text-sm text-slate/70">
              Sign in with email or OAuth to save drafts, export documents, and track applications.
            </p>
            <div className="mt-4 space-y-3">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Email</p>
                <Input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                />
                {fieldErrors.email ? (
                  <p className="text-xs text-coral">{fieldErrors.email}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate/60">Password</p>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setFieldErrors((prev) => ({ ...prev, password: undefined }));
                  }}
                />
                {fieldErrors.password ? (
                  <p className="text-xs text-coral">{fieldErrors.password}</p>
                ) : null}
              </div>
              <Button variant="secondary" className="w-full" onClick={handleEmailAuth} disabled={isBusy}>
                Sign in
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs text-slate/50">
              <span className="h-px flex-1 bg-mist" />
              <span>or continue with</span>
              <span className="h-px flex-1 bg-mist" />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="primary" onClick={() => handleOAuth('google')} disabled={isBusy}>
                <GoogleIcon />
                Continue with Google
              </Button>
              <Button variant="outline" onClick={() => handleOAuth('github')} disabled={isBusy}>
                <GitHubIcon />
                Continue with GitHub
              </Button>
            </div>
          </>
        )}

        {message ? <p className="mt-4 text-xs text-coral">{message}</p> : null}
        <p className="mt-4 text-xs text-slate/50">
          We never auto-apply for jobs. You stay in control.
        </p>
      </div>
    </div>
  );
}
