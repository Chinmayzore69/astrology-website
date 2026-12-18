import { beforeEach, describe, expect, it } from "vitest";
import {
  deleteChatForUser,
  deleteReportForUser,
  getUserStorageKey,
  loadUserJyotishData,
  saveReportForUser,
  upsertChatForUser,
  type SavedJyotishReport,
} from "@/lib/jyotish-storage";

describe("Strict multi-user Jyotish storage isolation", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("derives unique per-user storage keys and never uses global keys", () => {
    expect(getUserStorageKey("Alice@Example.com")).toBe("jyotish_data_alice@example.com");
    expect(getUserStorageKey("bob@example.com")).toBe("jyotish_data_bob@example.com");
    expect(getUserStorageKey("alice@example.com")).not.toBe(
      getUserStorageKey("bob@example.com"),
    );
  });

  it("isolates saved reports strictly between two accounts on the same device", () => {
    const aliceReport: SavedJyotishReport = {
      id: "r1",
      createdAt: "2026-01-01T00:00:00.000Z",
      birthDetails: {
        fullName: "Alice",
        dateOfBirth: "1995-05-10",
        birthTime: "09:30",
        timeUnknown: false,
        placeOfBirth: "Mumbai, India",
      },
      reportText: "## Alice Secret Chart",
    };

    saveReportForUser("alice@example.com", aliceReport);

    const aliceData = loadUserJyotishData("alice@example.com");
    const bobData = loadUserJyotishData("bob@example.com");

    expect(aliceData.reports).toHaveLength(1);
    expect(aliceData.birthDetails?.fullName).toBe("Alice");
    expect(bobData.reports).toHaveLength(0);
    expect(bobData.birthDetails).toBeNull();
  });

  it("isolates conversations and supports deleting only the active user's records", () => {
    upsertChatForUser("alice@example.com", {
      id: "c1",
      title: "Career reading",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-01T00:00:00.000Z",
      messages: [
        {
          id: "m1",
          role: "user",
          content: "Tell me about my Dasha",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
      ],
    });
    upsertChatForUser("bob@example.com", {
      id: "c2",
      title: "Bob consultation",
      createdAt: "2026-01-02T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
      messages: [],
    });

    deleteChatForUser("alice@example.com", "c1");
    expect(loadUserJyotishData("alice@example.com").chats).toHaveLength(0);
    expect(loadUserJyotishData("bob@example.com").chats).toHaveLength(1);

    saveReportForUser("alice@example.com", {
      id: "r1",
      createdAt: "2026-01-01T00:00:00.000Z",
      birthDetails: {
        fullName: "Alice",
        dateOfBirth: "1995-05-10",
        birthTime: "",
        timeUnknown: true,
        placeOfBirth: "Delhi, India",
      },
      reportText: "Sample",
    });
    deleteReportForUser("alice@example.com", "r1");
    expect(loadUserJyotishData("alice@example.com").reports).toHaveLength(0);
  });

  it("rejects mismatched ownership payloads stored inside another account key", () => {
    window.localStorage.setItem(
      getUserStorageKey("bob@example.com"),
      JSON.stringify({
        version: 1,
        userKey: "alice@example.com",
        birthDetails: { fullName: "Alice" },
        reports: [{ id: "leaked" }],
        chats: [],
      }),
    );

    const bobData = loadUserJyotishData("bob@example.com");
    expect(bobData.reports).toHaveLength(0);
    expect(bobData.birthDetails).toBeNull();
  });
});
