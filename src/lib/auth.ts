/**
 * Auth service — a clean, provider-ready authentication layer.
 *
 * ──────────────────────────────────────────────────────────────────────────
 * SECURITY
 * ──────────────────────────────────────────────────────────────────────────
 * - Passwords are NEVER stored in plain text. They are hashed with SHA-256
 *   (via the Web Crypto API) before being persisted to the mock account store.
 * - The browser only ever holds a random session token, never the password or
 *   its hash. Sessions live in either localStorage ("Remember Me") or
 *   sessionStorage (per-tab only).
 *
 * ──────────────────────────────────────────────────────────────────────────
 * CONNECTING A REAL PROVIDER (Supabase / Firebase / Auth0 / Cognito)
 * ──────────────────────────────────────────────────────────────────────────
 * The UI (AuthContext, AuthDialog, navbar) only depends on the exported
 * `AuthUser`, `AuthSession`, and the function signatures below. To go live:
 *   1. Replace the bodies of `signUp`, `signIn`, `signOut`, `getSession`,
 *      and `signInWithGoogle` with calls to your provider's SDK.
 *   2. Keep the same return shapes (AuthSession / AuthUser) so the UI needs
 *      no changes.
 *   3. For real backends, password hashing should happen server-side — remove
 *      `hashPassword` from the client and send credentials over HTTPS only.
 *
 * This mock implementation uses localStorage as a stand-in database so the
 * full sign-up → log-in → log-out flow works end-to-end for preview purposes.
 * ──────────────────────────────────────────────────────────────────────────
 */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  username: string;
  createdAt: string;
}

export interface AuthSession {
  /** A random, opaque session token. Not a password or password hash. */
  token: string;
  user: AuthUser;
  /** Epoch ms after which the session is considered expired. */
  expiresAt: number;
}

/** Which storage the session should live in. */
export type StorageKind = "local" | "session";

// --- Storage keys ---------------------------------------------------------
const ACCOUNTS_KEY = "kundli_accounts";
const SESSION_KEY = "kundli_session";
const TOKEN_BYTES = 32;

// --- Session lifetimes ----------------------------------------------------
// Persistent ("Remember Me"): 30 days. Per-tab: 12 hours.
const PERSISTENT_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

// --- Validation rules -----------------------------------------------------
export const PASSWORD_MIN_LENGTH = 8;

// --- Mock account record (not exposed to the UI) --------------------------
interface StoredAccount {
  id: string;
  name: string;
  email: string;
  username: string;
  passwordHash: string;
  createdAt: string;
}

// ──────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────

function getStorage(kind: StorageKind): Storage {
  return kind === "local" ? window.localStorage : window.sessionStorage;
}

function getAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]): void {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

/**
 * Hash a password with SHA-256 so plain text is never persisted.
 * NOTE: In production with a real backend, hashing should happen server-side.
 * This is purely to avoid storing plain text in the client-side mock store.
 */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Generate a cryptographically random session token. */
function generateToken(): string {
  const arr = new Uint8Array(TOKEN_BYTES);
  crypto.getRandomValues(arr);
  return Array.from(arr)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function createSession(account: StoredAccount, kind: StorageKind): AuthSession {
  const session: AuthSession = {
    token: generateToken(),
    user: {
      id: account.id,
      name: account.name,
      email: account.email,
      username: account.username,
      createdAt: account.createdAt,
    },
    expiresAt: Date.now() + (kind === "local" ? PERSISTENT_TTL_MS : SESSION_TTL_MS),
  };
  saveSession(session, kind);
  return session;
}

/** Persist the session to the chosen storage and remove it from the other. */
function saveSession(session: AuthSession, kind: StorageKind): void {
  getStorage(kind).setItem(SESSION_KEY, JSON.stringify(session));
  // Ensure we don't leave a stale session in the other storage kind.
  const other = kind === "local" ? window.sessionStorage : window.localStorage;
  other.removeItem(SESSION_KEY);
}

/** Remove any session from both storage kinds. */
function clearSession(): void {
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}

// ──────────────────────────────────────────────────────────────────────────
// Public API
// ──────────────────────────────────────────────────────────────────────────

/**
 * Read the current session from localStorage first, then sessionStorage.
 * Returns null if there is no valid, non-expired session.
 */
export function getSession(): AuthSession | null {
  const raw =
    window.localStorage.getItem(SESSION_KEY) ?? window.sessionStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    const session = JSON.parse(raw) as AuthSession;
    if (session.expiresAt && session.expiresAt < Date.now()) {
      clearSession();
      return null;
    }
    return session;
  } catch {
    clearSession();
    return null;
  }
}

/**
 * Register a new account.
 * @throws if the email is already registered.
 */
export async function signUp(
  name: string,
  email: string,
  password: string,
  storage: StorageKind,
): Promise<AuthSession> {
  const accounts = getAccounts();
  const normalizedEmail = email.trim().toLowerCase();

  if (accounts.some((a) => a.email === normalizedEmail)) {
    throw new Error("An account with this email already exists. Try signing in instead.");
  }

  // Derive a username from the email's local part so "Email or Username" login works.
  const username = normalizedEmail.split("@")[0] || normalizedEmail;
  const passwordHash = await hashPassword(password);

  const account: StoredAccount = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    username,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  accounts.push(account);
  saveAccounts(accounts);

  return createSession(account, storage);
}

/**
 * Authenticate with either an email or a username + password.
 * @throws if the account is not found or the password does not match.
 */
export async function signIn(
  identifier: string,
  password: string,
  storage: StorageKind,
): Promise<AuthSession> {
  const accounts = getAccounts();
  const normalized = identifier.trim().toLowerCase();

  const account = accounts.find(
    (a) => a.email === normalized || a.username === normalized,
  );

  if (!account) {
    throw new Error(
      "We couldn't find an account with those details. Check your email/username and try again.",
    );
  }

  const passwordHash = await hashPassword(password);
  if (passwordHash !== account.passwordHash) {
    throw new Error("That password doesn't match. Please try again.");
  }

  return createSession(account, storage);
}

/** Sign the current user out of this device immediately. */
export function signOut(): void {
  clearSession();
}

/**
 * Placeholder for Google OAuth.
 * Replace the body with your provider's redirect/popup call
 * (e.g. `supabase.auth.signInWithOAuth({ provider: "google" })`).
 */
export async function signInWithGoogle(): Promise<AuthSession> {
  throw new Error(
    "Google sign-in is coming soon. It will be available once we connect your authentication provider.",
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Validation helpers (used by the UI before submitting)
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

export function validateIdentifier(identifier: string): string | null {
  if (!identifier.trim()) return "Email or username is required.";
  return null;
}
