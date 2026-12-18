import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Orbit, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import {
  PASSWORD_MIN_LENGTH,
  validateEmail,
  validateIdentifier,
  validateName,
  validatePassword,
} from "@/lib/auth";

export type AuthMode = "login" | "signup";

interface AuthDialogProps {
  open: boolean;
  mode: AuthMode;
  onOpenChange: (open: boolean) => void;
  /** Switch between login and signup (e.g. from the toggle tab). */
  onModeChange: (mode: AuthMode) => void;
  /** Optional friendly notice shown above the tabs (e.g. login required for Jyotishi). */
  notice?: string;
  /** Called immediately after a user signs up or logs in successfully. */
  onAuthSuccess?: () => void;
}

/**
 * A single dialog that hosts both the Log In and Create Account flows.
 *
 * - Tabs at the top switch between the two forms.
 * - All fields are validated before submit with clear inline errors.
 * - Password fields include a show/hide eye toggle.
 * - "Remember Me" controls whether the session survives a browser restart
 *   (localStorage) or only the current tab (sessionStorage).
 * - "Continue with Google" is wired to the auth service's Google placeholder
 *   so it can be swapped for a real OAuth call without touching the UI.
 */
export function AuthDialog({
  open,
  mode,
  onOpenChange,
  onModeChange,
  notice,
  onAuthSuccess,
}: AuthDialogProps) {
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const returnFocus = useRef<HTMLElement | null>(null);

  // Shared state
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Sign-up fields
  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupErrors, setSignupErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  // Login fields
  const [identifier, setIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loginErrors, setLoginErrors] = useState<{ identifier?: string; password?: string }>({});

  // Forgot-password micro-view
  const [forgotOpen, setForgotOpen] = useState(false);

  // Reset transient state whenever the dialog opens.
  useEffect(() => {
    if (open) {
      setServerError("");
      setSubmitting(false);
      setShowPassword(false);
      setForgotOpen(false);
      setSignupErrors({});
      setLoginErrors({});
    }
  }, [open, mode]);

  const close = () => onOpenChange(false);

  // ── Sign-up submit ──────────────────────────────────────────────────────
  const handleSignUp = async (event: FormEvent) => {
    event.preventDefault();
    setServerError("");

    const nameErr = validateName(name);
    const emailErr = validateEmail(signupEmail);
    const passwordErr = validatePassword(signupPassword);
    const errors: { name?: string; email?: string; password?: string } = {};
    if (nameErr) errors.name = nameErr;
    if (emailErr) errors.email = emailErr;
    if (passwordErr) errors.password = passwordErr;
    setSignupErrors(errors);
    if (nameErr || emailErr || passwordErr) return;

    setSubmitting(true);
    try {
      await signUp(name, signupEmail, signupPassword, remember);
      close();
      onAuthSuccess?.();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Login submit ────────────────────────────────────────────────────────
  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setServerError("");

    const idErr = validateIdentifier(identifier);
    const pwErr = validatePassword(loginPassword);
    const errors: { identifier?: string; password?: string } = {};
    if (idErr) errors.identifier = idErr;
    if (pwErr) errors.password = pwErr;
    setLoginErrors(errors);
    if (idErr || pwErr) return;

    setSubmitting(true);
    try {
      await signIn(identifier, loginPassword, remember);
      close();
      onAuthSuccess?.();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Google (placeholder) ────────────────────────────────────────────────
  const handleGoogle = async () => {
    setServerError("");
    setSubmitting(true);
    try {
      await signInWithGoogle();
      close();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Google sign-in is unavailable right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="auth-dialog"
        onOpenAutoFocus={() => {
          const active = document.activeElement;
          returnFocus.current = active instanceof HTMLElement ? active : null;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocus.current?.focus();
        }}
      >
        <div className="tool-icon mb-2">
          <Orbit />
        </div>
        <DialogHeader>
          <DialogTitle className="font-display text-2xl leading-snug">
            {forgotOpen
              ? "Reset your password"
              : mode === "login"
                ? "Welcome back."
                : "Your cosmic journey starts here."}
          </DialogTitle>
          <DialogDescription>
            {forgotOpen
              ? "Enter your email and we'll send you a link to reset your password."
              : mode === "login"
                ? "Sign in to continue your journey."
                : "Create an account to save your reports and conversations."}
          </DialogDescription>
        </DialogHeader>

        {/* Forgot password view */}
        {forgotOpen ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Placeholder: real provider call goes here.
              setServerError(
                "Password reset will be available once your authentication provider is connected.",
              );
            }}
            className="space-y-4"
          >
            <label className="form-field" htmlFor="forgot-email">
              Email *
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            {serverError && (
              <p className="form-error" role="alert">
                {serverError}
              </p>
            )}
            <Button variant="cosmic" size="hero" className="w-full" type="submit">
              Send reset link <ArrowRight />
            </Button>
            <Button variant="nav" className="w-full" onClick={() => setForgotOpen(false)}>
              Back to sign in
            </Button>
          </form>
        ) : (
          <>
            {/* Tabs */}
            <div className="auth-tabs" role="tablist" aria-label="Authentication">
              <button
                role="tab"
                aria-selected={mode === "login"}
                className={mode === "login" ? "active" : ""}
                onClick={() => onModeChange("login")}
                type="button"
              >
                Log In
              </button>
              <button
                role="tab"
                aria-selected={mode === "signup"}
                className={mode === "signup" ? "active" : ""}
                onClick={() => onModeChange("signup")}
                type="button"
              >
                Create Account
              </button>
            </div>

            {/* Contextual notice (e.g. consulting Jyotishi requires login) */}
            {notice && (
              <p className="auth-notice" role="status">
                {notice}
              </p>
            )}

            {/* Server/global error */}
            {serverError && (
              <p className="form-error" role="alert">
                {serverError}
              </p>
            )}

            {/* Sign-up form */}
            {mode === "signup" && (
              <form onSubmit={handleSignUp} noValidate className="space-y-1">
                <label className="form-field" htmlFor="signup-name">
                  Full Name *
                  <input
                    id="signup-name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    maxLength={100}
                    aria-invalid={!!signupErrors.name}
                  />
                  {signupErrors.name && (
                    <span className="form-error">{signupErrors.name}</span>
                  )}
                </label>

                <label className="form-field" htmlFor="signup-email">
                  Email *
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!signupErrors.email}
                  />
                  {signupErrors.email && (
                    <span className="form-error">{signupErrors.email}</span>
                  )}
                </label>

                <div className="form-field">
                  <label htmlFor="signup-password">Password *</label>
                  <div className="password-field">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      aria-invalid={!!signupErrors.password}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                  {signupErrors.password ? (
                    <span className="form-error">{signupErrors.password}</span>
                  ) : (
                    <span className="password-hint">
                      Minimum {PASSWORD_MIN_LENGTH} characters.
                    </span>
                  )}
                </div>

                {/* Remember-me applies to sign-up too */}
                <label className="auth-remember">
                  <Checkbox checked={remember} onCheckedChange={(c) => setRemember(!!c)} />
                  <span>Remember me on this device</span>
                </label>

                <Button
                  variant="cosmic"
                  size="hero"
                  className="w-full"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Creating account…" : "Create account"} <ArrowRight />
                </Button>

                <div className="auth-divider">
                  <span>or</span>
                </div>

                <Button
                  variant="celestial"
                  size="hero"
                  className="google-button w-full"
                  type="button"
                  onClick={handleGoogle}
                  disabled={submitting}
                >
                  <GoogleIcon />
                  Continue with Google
                </Button>

                <p className="modal-note mt-4 flex items-start gap-2">
                  <ShieldCheck className="mt-1 size-4 shrink-0" />
                  Your password is hashed before storage. We never store plain-text passwords.
                </p>
              </form>
            )}

            {/* Login form */}
            {mode === "login" && (
              <form onSubmit={handleLogin} noValidate className="space-y-1">
                <label className="form-field" htmlFor="login-identifier">
                  Email or Username *
                  <input
                    id="login-identifier"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="you@example.com or your username"
                    aria-invalid={!!loginErrors.identifier}
                  />
                  {loginErrors.identifier && (
                    <span className="form-error">{loginErrors.identifier}</span>
                  )}
                </label>

                <div className="form-field">
                  <label htmlFor="login-password">Password *</label>
                  <div className="password-field">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Your password"
                      aria-invalid={!!loginErrors.password}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                  {loginErrors.password && (
                    <span className="form-error">{loginErrors.password}</span>
                  )}
                </div>

                <div className="auth-row">
                  <label className="auth-remember">
                    <Checkbox checked={remember} onCheckedChange={(c) => setRemember(!!c)} />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="auth-link"
                    onClick={() => setForgotOpen(true)}
                  >
                    Forgot Password?
                  </button>
                </div>

                <Button
                  variant="cosmic"
                  size="hero"
                  className="w-full"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Signing in…" : "Log In"} <ArrowRight />
                </Button>

                <div className="auth-divider">
                  <span>or</span>
                </div>

                <Button
                  variant="celestial"
                  size="hero"
                  className="google-button w-full"
                  type="button"
                  onClick={handleGoogle}
                  disabled={submitting}
                >
                  <GoogleIcon />
                  Continue with Google
                </Button>

                <p className="modal-note mt-4 flex items-start gap-2">
                  <LockKeyhole className="mt-1 size-4 shrink-0" />
                  Your session is stored securely. Uncheck "Remember me" to sign out when you close
                  this tab.
                </p>
              </form>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Inline Google "G" mark so we don't depend on an external image. */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}
