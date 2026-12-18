import { Clock, FileText, MessageCircle, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ChatConversation, SavedJyotishReport } from "@/lib/jyotish-storage";

interface SavedHistorySectionProps {
  userName: string;
  reports: SavedJyotishReport[];
  chats: ChatConversation[];
  activeReportId: string | null;
  onOpenReport: (report: SavedJyotishReport) => void;
  onDeleteReport: (reportId: string) => void;
  onOpenChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
  onNewChat: () => void;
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
  chats,
  activeReportId,
  onOpenReport,
  onDeleteReport,
  onOpenChat,
  onDeleteChat,
  onNewChat,
}: SavedHistorySectionProps) {
  const firstName = userName.trim().split(" ")[0] || "Seeker";

  return (
    <section id="saved-history" className="section site-container">
      <div className="section-heading">
        <div className="eyebrow">
          <Clock /> Private to {firstName}
        </div>
        <h2>Saved Reports &amp; History</h2>
        <p>
          Your saved Astrology Jyotish Reports and Jyotishi conversations live exclusively under
          your account and clear immediately when you log out.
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

          {reports.length === 0 ? (
            <div className="history-empty">
              <p>No saved reports yet. Generate your Astrology Jyotish Report above to save it here automatically.</p>
            </div>
          ) : (
            <ul className="history-list">
              {reports.map((report) => {
                const isActive = report.id === activeReportId;
                return (
                  <li
                    key={report.id}
                    className={`history-item ${isActive ? "is-active" : ""}`}
                  >
                    <button
                      type="button"
                      className="history-item-main"
                      onClick={() => onOpenReport(report)}
                    >
                      <span className="history-item-title">
                        {report.birthDetails.fullName}
                      </span>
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
              <h3>Jyotishi Conversations</h3>
            </div>
            <Button type="button" variant="celestial" size="sm" onClick={onNewChat}>
              <Plus /> New Chat
            </Button>
          </div>

          {chats.length === 0 ? (
            <div className="history-empty">
              <p>No saved conversations yet. Open Jyotishi to ask questions about your chart, Dasha, or remedies.</p>
            </div>
          ) : (
            <ul className="history-list">
              {chats.map((chat) => (
                <li key={chat.id} className="history-item">
                  <button
                    type="button"
                    className="history-item-main"
                    onClick={() => onOpenChat(chat.id)}
                  >
                    <span className="history-item-title">{chat.title}</span>
                    <span className="history-item-meta">
                      {chat.messages.length} message{chat.messages.length === 1 ? "" : "s"} ·{" "}
                      {formatDate(chat.updatedAt || chat.createdAt)}
                    </span>
                  </button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="history-delete"
                    aria-label={`Delete conversation ${chat.title}`}
                    title="Delete conversation"
                    onClick={() => onDeleteChat(chat.id)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
