/**
 * Strict multi-user isolated persistence for Jyotish birth details,
 * saved Astrology Jyotish Reports, and Jyotishi chat history.
 *
 * SECURITY / PRIVACY INVARIANT:
 * - Data is NEVER stored under a generic global key.
 * - Every account's data lives exclusively under `jyotish_data_${normalizedUserKey}`.
 * - Reading or writing always requires a valid user identifier (email or id).
 */

export interface BirthDetails {
  fullName: string;
  dateOfBirth: string;
  birthTime: string;
  timeUnknown: boolean;
  placeOfBirth: string;
}

export interface SavedJyotishReport {
  id: string;
  createdAt: string;
  birthDetails: BirthDetails;
  reportText: string;
  numerology?: {
    lifePath: number;
    birthNumber: number;
  } | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface UserJyotishData {
  version: 1;
  userKey: string;
  birthDetails: BirthDetails | null;
  reports: SavedJyotishReport[];
  chats: ChatConversation[];
}

const KEY_PREFIX = "jyotish_data_";

function normalizeUserKey(identifier: string): string {
  const cleaned = identifier.trim().toLowerCase();
  if (!cleaned) {
    throw new Error("A unique user email or ID is required for isolated storage.");
  }
  return cleaned;
}

/**
 * Returns the strict per-user localStorage key (never global/shared).
 */
export function getUserStorageKey(userEmailOrId: string): string {
  return `${KEY_PREFIX}${normalizeUserKey(userEmailOrId)}`;
}

export function createEmptyUserData(userEmailOrId: string): UserJyotishData {
  return {
    version: 1,
    userKey: normalizeUserKey(userEmailOrId),
    birthDetails: null,
    reports: [],
    chats: [],
  };
}

function getLocalStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadUserJyotishData(userEmailOrId: string | null | undefined): UserJyotishData {
  if (!userEmailOrId || !userEmailOrId.trim()) {
    return {
      version: 1,
      userKey: "",
      birthDetails: null,
      reports: [],
      chats: [],
    };
  }
  const normalized = normalizeUserKey(userEmailOrId);
  const storage = getLocalStorage();
  if (!storage) return createEmptyUserData(normalized);

  try {
    const raw = storage.getItem(getUserStorageKey(normalized));
    if (!raw) return createEmptyUserData(normalized);
    const parsed = JSON.parse(raw) as Partial<UserJyotishData>;
    // Double-check ownership inside the record itself so mismatched payloads never leak.
    if (parsed.userKey && parsed.userKey !== normalized) {
      return createEmptyUserData(normalized);
    }
    return {
      version: 1,
      userKey: normalized,
      birthDetails: parsed.birthDetails ?? null,
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      chats: Array.isArray(parsed.chats) ? parsed.chats : [],
    };
  } catch {
    return createEmptyUserData(normalized);
  }
}

export function saveUserJyotishData(
  userEmailOrId: string,
  data: UserJyotishData,
): UserJyotishData {
  const normalized = normalizeUserKey(userEmailOrId);
  const safeRecord: UserJyotishData = {
    version: 1,
    userKey: normalized,
    birthDetails: data.birthDetails ?? null,
    reports: Array.isArray(data.reports) ? data.reports : [],
    chats: Array.isArray(data.chats) ? data.chats : [],
  };
  const storage = getLocalStorage();
  if (storage) {
    storage.setItem(getUserStorageKey(normalized), JSON.stringify(safeRecord));
  }
  return safeRecord;
}

export function saveReportForUser(
  userEmailOrId: string,
  report: SavedJyotishReport,
): UserJyotishData {
  const current = loadUserJyotishData(userEmailOrId);
  const next: UserJyotishData = {
    ...current,
    birthDetails: report.birthDetails,
    reports: [report, ...current.reports.filter((item) => item.id !== report.id)],
  };
  return saveUserJyotishData(userEmailOrId, next);
}

export function deleteReportForUser(
  userEmailOrId: string,
  reportId: string,
): UserJyotishData {
  const current = loadUserJyotishData(userEmailOrId);
  const next: UserJyotishData = {
    ...current,
    reports: current.reports.filter((item) => item.id !== reportId),
  };
  return saveUserJyotishData(userEmailOrId, next);
}

export function upsertChatForUser(
  userEmailOrId: string,
  conversation: ChatConversation,
): UserJyotishData {
  const current = loadUserJyotishData(userEmailOrId);
  const rest = current.chats.filter((item) => item.id !== conversation.id);
  const next: UserJyotishData = {
    ...current,
    chats: [conversation, ...rest],
  };
  return saveUserJyotishData(userEmailOrId, next);
}

export function deleteChatForUser(
  userEmailOrId: string,
  chatId: string,
): UserJyotishData {
  const current = loadUserJyotishData(userEmailOrId);
  const next: UserJyotishData = {
    ...current,
    chats: current.chats.filter((item) => item.id !== chatId),
  };
  return saveUserJyotishData(userEmailOrId, next);
}

export function createConversationTitle(firstMessage: string): string {
  const cleaned = firstMessage.replace(/\s+/g, " ").trim();
  if (!cleaned) return "New Consultation";
  return cleaned.length > 42 ? `${cleaned.slice(0, 42).trim()}…` : cleaned;
}

export function makeId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
