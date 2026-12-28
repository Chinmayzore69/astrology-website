import type { User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface SignUpResult {
  user: AuthUser | null;
  needsEmailConfirmation: boolean;
}

export const PASSWORD_MIN_LENGTH = 8;

export function mapSupabaseUser(user: User): AuthUser {
  const email = user.email ?? "";
  const metadataName =
    typeof user.user_metadata?.["full_name"] === "string"
      ? user.user_metadata["full_name"].trim()
      : typeof user.user_metadata?.["name"] === "string"
        ? user.user_metadata["name"].trim()
        : "";
  const fallbackName = email.split("@")[0] || "Seeker";
  return {
    id: user.id,
    name: metadataName || fallbackName,
    email,
    createdAt: user.created_at,
  };
}

function requireSupabase() {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase authentication is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.",
    );
  }
  return supabase;
}

const AUTH_CHECK_TIMEOUT_MS = 6000;

export async function getCurrentAuthUser(): Promise<AuthUser | null> {
  if (!isSupabaseConfigured) return null;
  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError || !sessionData.session) return null;

    const result = await Promise.race([
      supabase.auth.getUser(),
      new Promise<null>((resolve) => {
        setTimeout(() => resolve(null), AUTH_CHECK_TIMEOUT_MS);
      }),
    ]);

    if (result && !result.error && result.data.user) {
      return mapSupabaseUser(result.data.user);
    }
    return mapSupabaseUser(sessionData.session.user);
  } catch {
    return null;
  }
}

export async function signUp(
  name: string,
  email: string,
  password: string,
): Promise<SignUpResult> {
  const client = requireSupabase();
  const normalizedEmail = email.trim().toLowerCase();
  const trimmedName = name.trim();

  const { data, error } = await client.auth.signUp({
    email: normalizedEmail,
    password,
    options: {
      data: {
        full_name: trimmedName,
      },
    },
  });

  if (error) {
    throw new Error(error.message || "Could not create your account. Please try again.");
  }

  if (data.session?.user) {
    return { user: mapSupabaseUser(data.session.user), needsEmailConfirmation: false };
  }

  return {
    user: data.user ? mapSupabaseUser(data.user) : null,
    needsEmailConfirmation: true,
  };
}

export async function signIn(email: string, password: string): Promise<AuthUser> {
  const client = requireSupabase();
  const normalizedEmail = email.trim().toLowerCase();

  const { data, error } = await client.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  });

  if (error || !data.user) {
    throw new Error(error?.message || "Invalid email or password. Please try again.");
  }

  return mapSupabaseUser(data.user);
}

export async function signInWithGoogle(): Promise<void> {
  const client = requireSupabase();
  const redirectTo = typeof window !== "undefined" ? window.location.origin : undefined;
  const { error } = await client.auth.signInWithOAuth({
    provider: "google",
    ...(redirectTo ? { options: { redirectTo } } : {}),
  });
  if (error) {
    throw new Error(error.message || "Google sign-in could not be started.");
  }
}

export async function requestPasswordReset(email: string): Promise<void> {
  const client = requireSupabase();
  const redirectTo = typeof window !== "undefined" ? window.location.origin : undefined;
  const { error } = await client.auth.resetPasswordForEmail(
    email.trim().toLowerCase(),
    redirectTo ? { redirectTo } : undefined,
  );
  if (error) {
    throw new Error(error.message || "Could not send password reset email.");
  }
}

export async function signOut(): Promise<void> {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message || "Could not sign out right now.");
  }
}

// ──────────────────────────────────────────────────────────────────────────
// Validation helpers
// ──────────────────────────────────────────────────────────────────────────

export function validateName(name: string): string | null {
  if (!name.trim()) return "Full name is required.";
  if (name.trim().length < 2) return "Please enter your full name (at least 2 characters).";
  return null;
}

export function validateEmail(email: string): string | null {
  if (!email.trim()) return "Email is required.";
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email.trim())) return "Please enter a valid email address.";
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required.";
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  return null;
}
