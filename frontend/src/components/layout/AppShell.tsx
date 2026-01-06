import React from 'react';
import { Button } from '../ui/Button';

interface AppShellProps {
  children: React.ReactNode;
  onSignIn?: () => void;
  onSignUp?: () => void;
}

export function AppShell({ children, onSignIn, onSignUp }: AppShellProps) {
  return (
    <div className="relative min-h-screen bg-cloud">
      <div className="pointer-events-none absolute inset-0 bg-hero" />
      <div className="relative z-10">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-jade text-white shadow-soft">
              JP
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-ink">JobPilot</p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate/60">AI Application Studio</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate md:flex">
            <button className="transition hover:text-ink">Workflow</button>
            <button className="transition hover:text-ink">Results</button>
            <button className="transition hover:text-ink">Application tracking</button>
            <button className="transition hover:text-ink">Security</button>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onSignIn}>
              Sign in
            </Button>
            <Button variant="primary" size="sm" onClick={onSignUp}>
              Sign up
            </Button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
