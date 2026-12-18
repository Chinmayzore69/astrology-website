import { o as __toESM } from "../_runtime.mjs";
import { g as require_react, h as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AuthContext-CRvu9S9o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var supabaseUrl = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SUPABASE_ANON_KEY": "sb_publishable_1KcDWqOvLx855O8tnnLV3Q_lh70qWFB",
	"VITE_SUPABASE_URL": "https://supabase.co"
}["VITE_SUPABASE_URL"]?.trim() ?? "";
var supabaseAnonKey = {
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/",
	"VITE_SUPABASE_ANON_KEY": "sb_publishable_1KcDWqOvLx855O8tnnLV3Q_lh70qWFB",
	"VITE_SUPABASE_URL": "https://supabase.co"
}["VITE_SUPABASE_ANON_KEY"]?.trim() ?? "";
var isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
var supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey, { auth: {
	persistSession: true,
	autoRefreshToken: true,
	detectSessionInUrl: true
} }) : null;
function requireSupabase$1() {
	if (!supabase) throw new Error("Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.");
	return supabase;
}
async function fetchUserReports(userId) {
	const { data, error } = await requireSupabase$1().from("reports").select("id, user_id, full_name, birth_date, birth_time, birth_time_unknown, birth_place, report_content, created_at").eq("user_id", userId).order("created_at", { ascending: false });
	if (error) throw new Error(error.message || "Could not load your saved Jyotish reports.");
	return data ?? [];
}
async function insertUserReport(input) {
	const { data, error } = await requireSupabase$1().from("reports").insert({
		user_id: input.user_id,
		full_name: input.full_name,
		birth_date: input.birth_date,
		birth_time: input.birth_time,
		birth_time_unknown: input.birth_time_unknown,
		birth_place: input.birth_place,
		report_content: input.report_content
	}).select("id, user_id, full_name, birth_date, birth_time, birth_time_unknown, birth_place, report_content, created_at").single();
	if (error) throw new Error(error.message || "Could not save your Jyotish report.");
	return data;
}
async function deleteUserReport(userId, reportId) {
	const { error } = await requireSupabase$1().from("reports").delete().eq("id", reportId).eq("user_id", userId);
	if (error) throw new Error(error.message || "Could not delete this report.");
}
async function fetchUserChatMessages(userId) {
	const { data, error } = await requireSupabase$1().from("chat_messages").select("id, user_id, role, content, created_at").eq("user_id", userId).order("created_at", { ascending: true });
	if (error) throw new Error(error.message || "Could not load your Jyotishi chat history.");
	return data ?? [];
}
async function insertUserChatMessage(input) {
	const { data, error } = await requireSupabase$1().from("chat_messages").insert({
		user_id: input.user_id,
		role: input.role,
		content: input.content
	}).select("id, user_id, role, content, created_at").single();
	if (error) throw new Error(error.message || "Could not save your chat message.");
	return data;
}
async function deleteUserChatMessages(userId) {
	const { error } = await requireSupabase$1().from("chat_messages").delete().eq("user_id", userId);
	if (error) throw new Error(error.message || "Could not clear your chat history.");
}
function mapSupabaseUser(user) {
	const email = user.email ?? "";
	const metadataName = typeof user.user_metadata?.["full_name"] === "string" ? user.user_metadata["full_name"].trim() : typeof user.user_metadata?.["name"] === "string" ? user.user_metadata["name"].trim() : "";
	const fallbackName = email.split("@")[0] || "Seeker";
	return {
		id: user.id,
		name: metadataName || fallbackName,
		email,
		createdAt: user.created_at
	};
}
function requireSupabase() {
	if (!isSupabaseConfigured || !supabase) throw new Error("Supabase authentication is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.");
	return supabase;
}
async function getCurrentAuthUser() {
	if (!supabase) return null;
	const { data, error } = await supabase.auth.getUser();
	if (error || !data.user) return null;
	return mapSupabaseUser(data.user);
}
async function signUp(name, email, password) {
	const client = requireSupabase();
	const normalizedEmail = email.trim().toLowerCase();
	const trimmedName = name.trim();
	const { data, error } = await client.auth.signUp({
		email: normalizedEmail,
		password,
		options: { data: { full_name: trimmedName } }
	});
	if (error) throw new Error(error.message || "Could not create your account. Please try again.");
	if (data.session?.user) return {
		user: mapSupabaseUser(data.session.user),
		needsEmailConfirmation: false
	};
	return {
		user: data.user ? mapSupabaseUser(data.user) : null,
		needsEmailConfirmation: true
	};
}
async function signIn(email, password) {
	const client = requireSupabase();
	const normalizedEmail = email.trim().toLowerCase();
	const { data, error } = await client.auth.signInWithPassword({
		email: normalizedEmail,
		password
	});
	if (error || !data.user) throw new Error(error?.message || "Invalid email or password. Please try again.");
	return mapSupabaseUser(data.user);
}
async function signInWithGoogle() {
	const client = requireSupabase();
	const redirectTo = typeof window !== "undefined" ? window.location.origin : void 0;
	const { error } = await client.auth.signInWithOAuth({
		provider: "google",
		...redirectTo ? { options: { redirectTo } } : {}
	});
	if (error) throw new Error(error.message || "Google sign-in could not be started.");
}
async function requestPasswordReset(email) {
	const client = requireSupabase();
	const redirectTo = typeof window !== "undefined" ? window.location.origin : void 0;
	const { error } = await client.auth.resetPasswordForEmail(email.trim().toLowerCase(), redirectTo ? { redirectTo } : void 0);
	if (error) throw new Error(error.message || "Could not send password reset email.");
}
async function signOut() {
	if (!supabase) return;
	const { error } = await supabase.auth.signOut();
	if (error) throw new Error(error.message || "Could not sign out right now.");
}
function validateName(name) {
	if (!name.trim()) return "Full name is required.";
	if (name.trim().length < 2) return "Please enter your full name (at least 2 characters).";
	return null;
}
function validateEmail(email) {
	if (!email.trim()) return "Email is required.";
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address.";
	return null;
}
function validatePassword(password) {
	if (!password) return "Password is required.";
	if (password.length < 8) return `Password must be at least 8 characters.`;
	return null;
}
var AuthContext = (0, import_react.createContext)(void 0);
function AuthProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (!supabase) {
			setUser(null);
			setLoading(false);
			return;
		}
		getCurrentAuthUser().then((current) => {
			if (active) setUser(current);
		}).finally(() => {
			if (active) setLoading(false);
		});
		const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
			if (!active) return;
			setUser(session?.user ? mapSupabaseUser(session.user) : null);
			setLoading(false);
		});
		return () => {
			active = false;
			listener.subscription.unsubscribe();
		};
	}, []);
	const signUp$1 = (0, import_react.useCallback)(async (name, email, password) => {
		const result = await signUp(name, email, password);
		if (!result.needsEmailConfirmation && result.user) setUser(result.user);
		return result;
	}, []);
	const signIn$1 = (0, import_react.useCallback)(async (email, password) => {
		const signedInUser = await signIn(email, password);
		setUser(signedInUser);
		return signedInUser;
	}, []);
	const signInWithGoogle$1 = (0, import_react.useCallback)(async () => {
		await signInWithGoogle();
	}, []);
	const resetPassword = (0, import_react.useCallback)(async (email) => {
		await requestPasswordReset(email);
	}, []);
	const signOut$1 = (0, import_react.useCallback)(async () => {
		setUser(null);
		await signOut();
	}, []);
	const value = (0, import_react.useMemo)(() => ({
		user,
		loading,
		isConfigured: isSupabaseConfigured,
		signUp: signUp$1,
		signIn: signIn$1,
		signInWithGoogle: signInWithGoogle$1,
		resetPassword,
		signOut: signOut$1
	}), [
		user,
		loading,
		signUp$1,
		signIn$1,
		signInWithGoogle$1,
		resetPassword,
		signOut$1
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const ctx = (0, import_react.useContext)(AuthContext);
	if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
	return ctx;
}
//#endregion
export { fetchUserReports as a, isSupabaseConfigured as c, validateName as d, validatePassword as f, fetchUserChatMessages as i, useAuth as l, deleteUserChatMessages as n, insertUserChatMessage as o, deleteUserReport as r, insertUserReport as s, AuthProvider as t, validateEmail as u };
