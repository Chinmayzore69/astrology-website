import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Plus, RefreshCw, Send, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { JyotishiAvatar } from "@/components/jyotishi-avatar";
import { FormattedText } from "@/components/formatted-text";
import { askJyotishiFn } from "@/lib/jyotish-ai";
import {
  type BirthDetails,
  type ChatMessage,
  type SavedJyotishReport,
} from "@/lib/jyotish-storage";

interface JyotishiChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  birthDetails: BirthDetails | null;
  reports: SavedJyotishReport[];
  messages: ChatMessage[];
  onAppendMessage: (role: "user" | "assistant", content: string) => Promise<void>;
  onClearHistory: () => Promise<void>;
}

const STARTER_PROMPTS = [
  "What does my Janma Rashi say about my strengths?",
  "How should I approach my current Vimshottari Dasha?",
  "Suggest gentle daily Vedic remedies (Upaya) for clarity",
];

export function JyotishiChatDialog({
  open,
  onOpenChange,
  userName,
  birthDetails,
  reports,
  messages,
  onAppendMessage,
  onClearHistory,
}: JyotishiChatDialogProps) {
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, messages.length, thinking]);

  useEffect(() => {
    if (!open) {
      setError("");
      setLastFailedText(null);
    }
  }, [open]);

  const sendMessage = async (rawText: string, skipPersistUser = false) => {
    const text = rawText.trim();
    if (!text || thinking) return;

    setError("");
    setLastFailedText(null);
    setThinking(true);
    if (!skipPersistUser) {
      setInput("");
    }

    try {
      if (!skipPersistUser) {
        await onAppendMessage("user", text);
      }

      const history = messages.slice(-16).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const { reply } = await askJyotishiFn({
        data: {
          userName,
          birthDetails: birthDetails ?? null,
          latestReportText: reports[0]?.reportText ?? null,
          history,
          message: text,
        },
      });

      await onAppendMessage("assistant", reply);
    } catch (err) {
      setLastFailedText(text);
      setError(
        err instanceof Error
          ? err.message
          : "Jyotishi could not respond just now. Please wait a moment and try again.",
      );
    } finally {
      setThinking(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const hasSavedChart = reports.length > 0 || Boolean(birthDetails);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="jyotishi-dialog">
        <DialogHeader className="sr-only">
          <DialogTitle>Jyotishi — Vedic AI Astrologer</DialogTitle>
          <DialogDescription>
            Consult Jyotishi with your saved birth details and Jyotish reports automatically in
            context.
          </DialogDescription>
        </DialogHeader>

        <div className="jyotishi-shell jyotishi-shell-single">
          <div className="jyotishi-main">
            <header className="jyotishi-header flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <JyotishiAvatar size="sm" thinking={thinking} />
                <div className="min-w-0">
                  <div className="jyotishi-badge">
                    <Sparkles className="size-3" />
                    <span>Jyotishi • Vedic AI Astrologer</span>
                  </div>
                  <p className="jyotishi-status">
                    {thinking
                      ? "Consulting the stars…"
                      : hasSavedChart
                        ? `Aware of ${birthDetails?.fullName ?? reports[0]?.birthDetails.fullName ?? userName}'s saved Jyotish profile`
                        : "Ready for your Vedic Jyotish questions"}
                  </p>
                </div>
              </div>
              {messages.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="shrink-0 text-xs text-muted-foreground hover:text-destructive"
                  disabled={thinking}
                  onClick={() => {
                    setError("");
                    setLastFailedText(null);
                    void onClearHistory();
                  }}
                >
                  <Trash2 className="size-3.5" /> Clear chat
                </Button>
              )}
            </header>

            <div className="jyotishi-messages">
              {messages.length === 0 && !thinking ? (
                <div className="jyotishi-welcome">
                  <JyotishiAvatar size="lg" thinking={false} />
                  <h3>Namaste, {userName.trim().split(" ")[0] || "Seeker"}.</h3>
                  <p>
                    {hasSavedChart
                      ? "I have your saved birth details and Jyotish report close at hand. Ask about your Janma Rashi, Nakshatra, Vimshottari Dasha, career, relationships, or Vedic remedies."
                      : "I am Jyotishi, your Vedic AI Astrologer. Ask me anything about Vedic Jyotish, or generate your Astrology Jyotish Report so I can remember your chart personally."}
                  </p>
                  <div className="jyotishi-starters">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        className="jyotishi-starter-btn"
                        onClick={() => void sendMessage(prompt)}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div key={msg.id} className={`jyotishi-msg jyotishi-msg-${msg.role}`}>
                      {msg.role === "assistant" && (
                        <JyotishiAvatar size="sm" className="mt-0.5 shrink-0" />
                      )}
                      <div className="jyotishi-bubble">
                        {msg.role === "assistant" ? (
                          <FormattedText text={msg.content} />
                        ) : (
                          <p className="whitespace-pre-wrap">{msg.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  {thinking && (
                    <div className="jyotishi-msg jyotishi-msg-assistant" role="status">
                      <JyotishiAvatar size="sm" thinking className="mt-0.5 shrink-0" />
                      <div className="jyotishi-bubble jyotishi-thinking-bubble">
                        <span className="thinking-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </span>
                        <span>Consulting the stars / Thinking…</span>
                      </div>
                    </div>
                  )}
                </>
              )}

              {error && (
                <div className="jyotish-alert mx-auto max-w-xl" role="alert">
                  <p>{error}</p>
                  {lastFailedText && (
                    <Button
                      type="button"
                      variant="celestial"
                      size="sm"
                      disabled={thinking}
                      onClick={() => void sendMessage(lastFailedText, true)}
                    >
                      <RefreshCw /> Retry
                    </Button>
                  )}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form className="jyotishi-composer" onSubmit={handleSubmit}>
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Jyotishi about your Rashi, Nakshatra, Dasha, career, relationships, or Upaya…"
                rows={1}
                disabled={thinking}
                aria-label="Message Jyotishi"
              />
              <Button
                type="submit"
                variant="cosmic"
                size="icon"
                disabled={thinking || !input.trim()}
                aria-label="Send message"
                className="h-11 w-11 shrink-0"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
