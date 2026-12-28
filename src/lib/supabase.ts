import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const FALLBACK_SUPABASE_URL = "https://iitetatytwdjgocowadk.supabase.co";
const FALLBACK_SUPABASE_ANON_KEY = "sb_publishable_1KcDWqOvLx855O8tnnLV3Q_lh70qWFB";

const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL ?? "").trim();
const rawSupabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? "").trim();

const supabaseUrl = rawSupabaseUrl || FALLBACK_SUPABASE_URL;
const supabaseAnonKey = rawSupabaseAnonKey || FALLBACK_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const isBrowser = typeof window !== "undefined";

// In-memory fallback storage prevents SecurityError/QuotaExceededError in strict privacy modes.
function createSafeAuthStorage() {
  const memory = new Map<string, string>();
  const getLocal = (): Storage | null => {
    try {
      return typeof window !== "undefined" ? window.localStorage : null;
    } catch {
      return null;
    }
  };
  return {
    getItem(key: string): string | null {
      try {
        const store = getLocal();
        if (store) return store.getItem(key);
      } catch {
        // Fall through to memory store.
      }
      return memory.get(key) ?? null;
    },
    setItem(key: string, value: string): void {
      try {
        const store = getLocal();
        if (store) {
          store.setItem(key, value);
          return;
        }
      } catch {
        // Fall through to memory store.
      }
      memory.set(key, value);
    },
    removeItem(key: string): void {
      try {
        const store = getLocal();
        if (store) {
          store.removeItem(key);
          return;
        }
      } catch {
        // Fall through to memory store.
      }
      memory.delete(key);
    },
  };
}

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    flowType: "pkce",
    persistSession: isBrowser,
    autoRefreshToken: isBrowser,
    detectSessionInUrl: isBrowser,
    storage: createSafeAuthStorage(),
  },
});

export interface SupabaseReportRow {
  id: string;
  user_id: string;
  full_name: string;
  birth_date: string;
  birth_time: string | null;
  birth_time_unknown: boolean;
  birth_place: string;
  report_content: string;
  created_at?: string;
}

export interface SupabaseChatMessageRow {
  id: string;
  user_id: string;
  role: "user" | "assistant";
  content: string;
  created_at?: string;
}

function requireSupabase(): SupabaseClient {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your environment.",
    );
  }
  return supabase;
}

export async function fetchUserReports(userId: string): Promise<SupabaseReportRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("reports")
    .select(
      "id, user_id, full_name, birth_date, birth_time, birth_time_unknown, birth_place, report_content, created_at",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message || "Could not load your saved Jyotish reports.");
  }
  return (data ?? []) as SupabaseReportRow[];
}

export async function insertUserReport(input: {
  user_id: string;
  full_name: string;
  birth_date: string;
  birth_time: string | null;
  birth_time_unknown: boolean;
  birth_place: string;
  report_content: string;
}): Promise<SupabaseReportRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("reports")
    .insert({
      user_id: input.user_id,
      full_name: input.full_name,
      birth_date: input.birth_date,
      birth_time: input.birth_time,
      birth_time_unknown: input.birth_time_unknown,
      birth_place: input.birth_place,
      report_content: input.report_content,
    })
    .select(
      "id, user_id, full_name, birth_date, birth_time, birth_time_unknown, birth_place, report_content, created_at",
    )
    .single();

  if (error) {
    throw new Error(error.message || "Could not save your Jyotish report.");
  }
  return data as SupabaseReportRow;
}

export async function deleteUserReport(userId: string, reportId: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client
    .from("reports")
    .delete()
    .eq("id", reportId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message || "Could not delete this report.");
  }
}

export async function fetchUserChatMessages(userId: string): Promise<SupabaseChatMessageRow[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("chat_messages")
    .select("id, user_id, role, content, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message || "Could not load your Jyotishi chat history.");
  }
  return (data ?? []) as SupabaseChatMessageRow[];
}

export async function insertUserChatMessage(input: {
  user_id: string;
  role: "user" | "assistant";
  content: string;
}): Promise<SupabaseChatMessageRow> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("chat_messages")
    .insert({
      user_id: input.user_id,
      role: input.role,
      content: input.content,
    })
    .select("id, user_id, role, content, created_at")
    .single();

  if (error) {
    throw new Error(error.message || "Could not save your chat message.");
  }
  return data as SupabaseChatMessageRow;
}

export async function deleteUserChatMessages(userId: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from("chat_messages").delete().eq("user_id", userId);

  if (error) {
    throw new Error(error.message || "Could not clear your chat history.");
  }
}

export async function deleteSingleChatMessage(userId: string, messageId: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client
    .from("chat_messages")
    .delete()
    .eq("id", messageId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message || "Could not delete this chat message.");
  }
}
