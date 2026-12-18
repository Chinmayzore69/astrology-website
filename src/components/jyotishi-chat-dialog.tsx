import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  MessageSquare,
  PanelLeft,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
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
import {
  createConversationTitle,
  makeId,
  type BirthDetails,
  type ChatConversation,
  type ChatMessage,
  type SavedJyotishReport,
} from "@/lib/jyotish-storage";
import {
  buildJyotishiSystemPrompt,
  callPollinations,
  PollinationsError,
  type PollinationsMessage,
} from "@/lib/pollinations";

interface JyotishiChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userName: string;
  birthDetails: BirthDetails | null;
  reports: SavedJyotishReport[];
  chats: ChatConversation[];
  activeChatId: string | null;
  onSelectChat: (chatId: string | null) => void;
  onUpsertChat: (chat: ChatConversation) => void;
  onDeleteChat: (chatId: string) => void;
}

const STARTER_PROMPTS = [
  "What does my Janma Rashi say about my strengths?",
  "How should I approach my current Dasha period?",
  "Suggest gentle daily Vedic remedies (Upaya) for clarity",
];

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function JyotishiChatDialog({
  open,
  onOpenChange,
  userName,
  birthDetails,
  reports,
  chats,
  activeChatId,
  onSelectChat,
  onUpsertChat,
  onDeleteChat,
}: JyotishiChatDialogProps) {
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const activeChat = activeChatId ? chats.find((c) => c.id === activeChatId) ?? null : null;
  const messages = activeChat?.messages ?? [];

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [open, messages.length, thinking]);

  useEffect(() => {
    if (!open) {
      setError("");
      setLastFailedText(null);
      setSidebarOpen(false);
    }
  }, [open]);

  const handleNewChat = () => {
    onSelectChat(null);
    setError("");
    setLastFailedText(null);
    setSidebarOpen(false);
    textareaRef.current?.focus();
  };

  const sendMessage = async (rawText: string, reuseExistingUserMessage = false) => {
    const text = rawText.trim();
    if (!text || thinking) return;

    const now = new Date().toISOString();
    let baseChat: ChatConversation;
    let updatedMessages: ChatMessage[];

    if (reuseExistingUserMessage && activeChat) {
      baseChat = activeChat;
      updatedMessages = activeChat.messages;
    } else if (activeChat) {
      const userMessage: ChatMessage = {
        id: makeId("msg"),
        role: "user",
        content: text,
        createdAt: now,
      };
      updatedMessages = [...activeChat.messages, userMessage];
      baseChat = {
        ...activeChat,
        title:
          activeChat.messages.length === 0
            ? createConversationTitle(text)
            : activeChat.title,
        updatedAt: now,
        messages: updatedMessages,
      };
      onUpsertChat(baseChat);
      setInput("");
    } else {
      const userMessage: ChatMessage = {
        id: makeId("msg"),
        role: "user",
        content: text,
        createdAt: now,
      };
      updatedMessages = [userMessage];
      baseChat = {
        id: makeId("chat"),
        title: createConversationTitle(text),
        createdAt: now,
        updatedAt: now,
        messages: updatedMessages,
      };
      onSelectChat(baseChat.id);
      onUpsertChat(baseChat);
      setInput("");
    }

    setError("");
    setLastFailedText(null);
    setThinking(true);

    try {
      // Hidden system context injects saved Birth Details & Astrology Jyotish Reports automatically.
      const systemPrompt = buildJyotishiSystemPrompt(userName, birthDetails, reports);
      const historyPayload: PollinationsMessage[] = [
        { role: "system", content: systemPrompt },
        ...updatedMessages.slice(-16).map((m) => ({
          role: m.role,
          content: m.content,
        })),
      ];

      const reply = await callPollinations(historyPayload);
      const assistantMessage: ChatMessage = {
        id: makeId("msg"),
        role: "assistant",
        content: reply,
        createdAt: new Date().toISOString(),
      };
      const completedChat: ChatConversation = {
        ...baseChat,
        updatedAt: assistantMessage.createdAt,
        messages: [...updatedMessages, assistantMessage],
      };
      onUpsertChat(completedChat);
    } catch (err) {
      setLastFailedText(text);
      if (err instanceof PollinationsError) {
        setError(err.message);
      } else {
        setError(
          "Jyotishi could not respond just now. Please wait a few seconds and try again.",
        );
      }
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

        <div className="jyotishi-shell">
          <aside className={`jyotishi-sidebar ${sidebarOpen ? "is-open" : ""}`}>
            <div className="jyotishi-sidebar-head">
              <Button
                type="button"
                variant="cosmic"
                size="sm"
                className="w-full"
                onClick={handleNewChat}
              >
                <Plus /> New Chat
              </Button>
            </div>

            <div className="jyotishi-sidebar-list" aria-label="Past conversations">
              {chats.length === 0 ? (
                <p className="jyotishi-sidebar-empty">
                  Your private conversations with Jyotishi will appear here.
                </p>
              ) : (
                chats.map((chat) => {
                  const active = chat.id === activeChatId;
                  return (
                    <div
                      key={chat.id}
                      className={`jyotishi-chat-row ${active ? "is-active" : ""}`}
                    >
                      <button
                        type="button"
                        className="jyotishi-chat-btn"
                        onClick={() => {
                          onSelectChat(chat.id);
                          setError("");
                          setLastFailedText(null);
                          setSidebarOpen(false);
                        }}
                      >
                        <MessageSquare className="size-3.5 shrink-0" />
                        <span className="min-w-0 flex-1 text-left">
                          <span className="block truncate text-xs font-medium text-foreground">
                            {chat.title}
                          </span>
                          <span className="block text-[10px] text-muted-foreground">
                            {formatShortDate(chat.updatedAt || chat.createdAt)}
                          </span>
                        </span>
                      </button>
                      <button
                        type="button"
                        className="jyotishi-chat-del"
                        aria-label={`Delete conversation ${chat.title}`}
                        title="Delete chat"
                        onClick={() => onDeleteChat(chat.id)}
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          <div className="jyotishi-main">
            <header className="jyotishi-header">
              <div className="flex items-center gap-3 min-w-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="md:hidden shrink-0"
                  aria-label="Toggle conversations list"
                  onClick={() => setSidebarOpen((v) => !v)}
                >
                  <PanelLeft className="size-4" />
                </Button>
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
                        : "Ready for your questions"}
                  </p>
                </div>
              </div>
            </header>

            <div className="jyotishi-messages">
              {messages.length === 0 && !thinking ? (
                <div className="jyotishi-welcome">
                  <JyotishiAvatar size="lg" thinking={false} />
                  <h3>Namaste, {userName.trim().split(" ")[0] || "Seeker"}.</h3>
                  <p>
                    {hasSavedChart
                      ? "I have your saved birth details and Jyotish report close at hand. Ask about your Rashi, Nakshatra, Dasha, career, relationships, or Vedic remedies."
                      : "I am Jyotishi, your Vedic AI Astrologer. Ask me anything about Vedic astrology, or generate your Astrology Jyotish Report so I can remember your chart personally."}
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
                    <div
                      key={msg.id}
                      className={`jyotishi-msg jyotishi-msg-${msg.role}`}
                    >
                      {msg.role === "assistant" && (
                        <JyotishiAvatar size="sm" className="shrink-0 mt-0.5" />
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
                      <JyotishiAvatar size="sm" thinking className="shrink-0 mt-0.5" />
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
                placeholder="Ask Jyotishi about your chart, Dasha, career, relationships, or remedies…"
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
                className="shrink-0 h-11 w-11"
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
