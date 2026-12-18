import { Clock, FileText, MessageCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ChatMessage, SavedJyotishReport } from "@/lib/jyotish-storage";

interface SavedHistorySectionProps {
  userName: string;
  reports: SavedJyotishReport[];
  chatMessages: ChatMessage[];
  activeReportId: string | null;
  loading?: boolean;
  onOpenReport: (report: SavedJyotishReport) => void;
  onDeleteReport: (reportId: string) => void;
  onOpenChat: () => void;
  onClearChatHistory: () => void;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export function SavedHistorySection({
  userName,
  reports,
  chatMessages,
  activeReportId,
  loading = false,
  onOpenReport,
  onDeleteReport,
  onOpenChat,
  onClearChatHistory,
}: SavedHistorySectionProps) {
  const firstName = userName.trim().split(" ")[0] || "Seeker";
  const userQuestions = chatMessages.filter((m) => m.role === "user").slice(-5).reverse();

  return (
    <section id="saved-history" className="section site-container">
      <div className="section-heading">
        <div className="eyebrow">
          <Clock /> Private to {firstName}
        </div>
        <h2>Saved Reports &amp; History</h2>
        <p>
          Your saved Astrology Jyotish Reports and Jyotishi messages sync privately to your account
          and clear immediately when you log out.
        </p>
      </div>

      <div className="history-grid">
        <div className="history-panel">
          <div className="history-panel-head">
            <div className="flex items-center gap-2.5">
              <FileText className="size-4 text-primary" />
              <h3>Jyotish Reports</h3>
            </div>
            <span className="history-count">{reports.length}</span>
          </div>

          {loading ? (
            <div className="history-empty">
              <p>Loading your saved Jyotish reports…</p>
            </div>
          ) : reports.length === 0 ? (
            <div className="history-empty">
              <p>
                No saved reports yet. Generate your Astrology Jyotish Report above to save it here
                automatically.
              </p>
            </div>
          ) : (
            <ul className="history-list">
              {reports.map((report) => {
                const isActive = report.id === activeReportId;
                return (
                  <li key={report.id} className={`history-item ${isActive ? "is-active" : ""}`}>
                    <button
                      type="button"
                      className="history-item-main"
                      onClick={() => onOpenReport(report)}
                    >
                      <span className="history-item-title">{report.birthDetails.fullName}</span>
                      <span className="history-item-meta">
                        {report.birthDetails.dateOfBirth} · {report.birthDetails.placeOfBirth} ·{" "}
                        {formatDate(report.createdAt)}
                      </span>
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="history-delete"
                      aria-label={`Delete report for ${report.birthDetails.fullName}`}
                      title="Delete report"
                      onClick={() => onDeleteReport(report.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="history-panel">
          <div className="history-panel-head">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="size-4 text-cyan" />
              <h3>Jyotishi Chat History</h3>
            </div>
            <div className="flex items-center gap-2">
              <Button type="button" variant="celestial" size="sm" onClick={onOpenChat}>
                Open Chat
              </Button>
              {chatMessages.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="history-delete"
                  aria-label="Clear chat history"
                  title="Clear chat history"
                  onClick={onClearChatHistory}
                >
                  <Trash2 className="size-4" />
                </Button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="history-empty">
              <p>Loading your Jyotishi chat history…</p>
            </div>
          ) : chatMessages.length === 0 ? (
            <div className="history-empty">
              <p>
                No saved messages yet. Open Jyotishi to ask questions about your Janma Rashi,
                Nakshatra, Dasha, or Upaya.
              </p>
            </div>
          ) : (
            <ul className="history-list">
              {userQuestions.map((msg) => (
                <li key={msg.id} className="history-item">
                  <button type="button" className="history-item-main" onClick={onOpenChat}>
                    <span className="history-item-title">{msg.content}</span>
                    <span className="history-item-meta">{formatDate(msg.createdAt)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
