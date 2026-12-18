import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getSession,
  signIn as signInService,
  signInWithGoogle as signInWithGoogleService,
  signOut as signOutService,
  signUp as signUpService,
  type AuthUser,
} from "@/lib/auth";

/**
 * AuthContext exposes the current user and auth methods to the rest of the app.
 *
 * On mount it hydrates state from any existing session (localStorage first,
 * then sessionStorage). This makes "Remember Me" persistent across browser
 * restarts while non-remembered sessions only last as long as the tab.
 */

interface AuthContextValue {
  /** The currently authenticated user, or null when logged out. */
  user: AuthUser | null;
  /** True while the initial session check is running. */
  loading: boolean;
  /** Create a new account and sign the user in. */
  signUp: (name: string, email: string, password: string, remember: boolean) => Promise<void>;
  /** Sign in with email/username + password. */
  signIn: (identifier: string, password: string, remember: boolean) => Promise<void>;
  /** Placeholder for Google OAuth. */
  signInWithGoogle: () => Promise<void>;
  /** End the session on this device immediately. */
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Hydrate from a saved session on mount.
  useEffect(() => {
    const session = getSession();
    if (session) setUser(session.user);
    setLoading(false);
  }, []);

  const signUp = useCallback(
    async (name: string, email: string, password: string, remember: boolean) => {
      const session = await signUpService(name, email, password, remember ? "local" : "session");
      setUser(session.user);
    },
    [],
  );

  const signIn = useCallback(
    async (identifier: string, password: string, remember: boolean) => {
      const session = await signInService(
        identifier,
        password,
        remember ? "local" : "session",
      );
      setUser(session.user);
    },
    [],
  );

  const signInWithGoogle = useCallback(async () => {
    const session = await signInWithGoogleService();
    setUser(session.user);
  }, []);

  const signOut = useCallback(() => {
    signOutService();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, signUp, signIn, signInWithGoogle, signOut }),
    [user, loading, signUp, signIn, signInWithGoogle, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
