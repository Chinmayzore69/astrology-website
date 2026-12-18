import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Orbit, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  validateName,
  validatePassword,
} from "@/lib/auth";

export type AuthMode = "login" | "signup";

interface AuthDialogProps {
  open: boolean;
  mode: AuthMode;
  onOpenChange: (open: boolean) => void;
  onModeChange: (mode: AuthMode) => void;
  notice?: string;
  onAuthSuccess?: () => void;
}

export function AuthDialog({
  open,
  mode,
  onOpenChange,
  onModeChange,
  notice,
  onAuthSuccess,
}: AuthDialogProps) {
  const { signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const returnFocus = useRef<HTMLElement | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupErrors, setSignupErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErrors, setLoginErrors] = useState<{ email?: string; password?: string }>({});

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  useEffect(() => {
    if (open) {
      setServerError("");
      setStatusMessage("");
      setSubmitting(false);
      setShowPassword(false);
      setForgotOpen(false);
      setSignupErrors({});
      setLoginErrors({});
    }
  }, [open, mode]);

  const close = () => onOpenChange(false);

  const handleSignUp = async (event: FormEvent) => {
    event.preventDefault();
    setServerError("");
    setStatusMessage("");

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
      const result = await signUp(name, signupEmail, signupPassword);
      if (result.needsEmailConfirmation) {
        setStatusMessage(
          "Account created! Please check your email inbox to confirm your address before signing in.",
        );
        return;
      }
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

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setServerError("");
    setStatusMessage("");

    const emailErr = validateEmail(loginEmail);
    const pwErr = validatePassword(loginPassword);
    const errors: { email?: string; password?: string } = {};
    if (emailErr) errors.email = emailErr;
    if (pwErr) errors.password = pwErr;
    setLoginErrors(errors);
    if (emailErr || pwErr) return;

    setSubmitting(true);
    try {
      await signIn(loginEmail, loginPassword);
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

  const handleForgotSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setServerError("");
    setStatusMessage("");
    const emailErr = validateEmail(forgotEmail);
    if (emailErr) {
      setServerError(emailErr);
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword(forgotEmail);
      setStatusMessage("Password reset link sent. Please check your email inbox.");
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Could not send password reset email.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setServerError("");
    setStatusMessage("");
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Google sign-in is unavailable right now.",
      );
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
              ? "Enter your email and we will send you a password reset link."
              : mode === "login"
                ? "Sign in with Supabase Auth to access your saved Jyotish reports and chat history."
                : "Create an account to save your Astrology Jyotish Reports and Jyotishi conversations."}
          </DialogDescription>
        </DialogHeader>

        {forgotOpen ? (
          <form onSubmit={handleForgotSubmit} noValidate className="space-y-4">
            <label className="form-field" htmlFor="forgot-email">
              Email *
              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </label>
            {statusMessage && (
              <p className="auth-notice" role="status">
                {statusMessage}
              </p>
            )}
            {serverError && (
              <p className="form-error" role="alert">
                {serverError}
              </p>
            )}
            <Button
              variant="cosmic"
              size="hero"
              className="w-full"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Sending link…" : "Send reset link"} <ArrowRight />
            </Button>
            <Button
              variant="nav"
              type="button"
              className="w-full"
              onClick={() => {
                setForgotOpen(false);
                setServerError("");
                setStatusMessage("");
              }}
            >
              Back to sign in
            </Button>
          </form>
        ) : (
          <>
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

            {notice && (
              <p className="auth-notice" role="status">
                {notice}
              </p>
            )}

            {statusMessage && (
              <p className="auth-notice" role="status">
                {statusMessage}
              </p>
            )}

            {serverError && (
              <p className="form-error" role="alert">
                {serverError}
              </p>
            )}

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
                  {signupErrors.name && <span className="form-error">{signupErrors.name}</span>}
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
                  {signupErrors.email && <span className="form-error">{signupErrors.email}</span>}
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

                <Button
                  variant="cosmic"
                  size="hero"
                  className="mt-3 w-full"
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
                  Protected by Supabase Auth. Your reports and chat history are scoped exclusively
                  to your account.
                </p>
              </form>
            )}

            {mode === "login" && (
              <form onSubmit={handleLogin} noValidate className="space-y-1">
                <label className="form-field" htmlFor="login-email">
                  Email *
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!loginErrors.email}
                  />
                  {loginErrors.email && <span className="form-error">{loginErrors.email}</span>}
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

                <div className="auth-row justify-end">
                  <button
                    type="button"
                    className="auth-link"
                    onClick={() => {
                      setForgotOpen(true);
                      setForgotEmail(loginEmail);
                      setServerError("");
                      setStatusMessage("");
                    }}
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
                  Signing out immediately clears your active reports and chat messages from this
                  screen.
                </p>
              </form>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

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
