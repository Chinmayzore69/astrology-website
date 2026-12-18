import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Fingerprint,
  Globe2,
  Heart,
  LogOut,
  Menu,
  MessageCircle,
  Orbit,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { KundliEntry, type Entry } from "@/components/kundli-entry";
import { AuthDialog, type AuthMode } from "@/components/auth-dialog";
import { JyotishReportSection } from "@/components/jyotish-report-section";
import { SavedHistorySection } from "@/components/saved-history-section";
import { JyotishiChatDialog } from "@/components/jyotishi-chat-dialog";
import { JyotishiAvatar } from "@/components/jyotishi-avatar";
import { VedicWheel } from "@/components/vedic-wheel";
import { useAuth } from "@/contexts/AuthContext";
import {
  makeId,
  type BirthDetails,
  type ChatMessage,
  type SavedJyotishReport,
} from "@/lib/jyotish-storage";
import {
  deleteUserChatMessages,
  deleteUserReport,
  fetchUserChatMessages,
  fetchUserReports,
  insertUserChatMessage,
  insertUserReport,
  isSupabaseConfigured,
  type SupabaseChatMessageRow,
  type SupabaseReportRow,
} from "@/lib/supabase";
import cosmicArt from "@/assets/cosmic-background.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kundli AI — Discover yourself through Vedic stars and wisdom" },
      {
        name: "description",
        content:
          "Generate your personalized Astrology Jyotish Report and consult Jyotishi, your Vedic AI Astrologer, grounded in Janma Rashi, Nakshatra, and Vimshottari Dasha.",
      },
      { property: "og:title", content: "Kundli AI — Discover yourself through Vedic stars and wisdom" },
      {
        property: "og:description",
        content:
          "Ancient Vedic wisdom, personalized Jyotish reports, and live guidance with Jyotishi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const JYOTISHI_LOGIN_PROMPT =
  "Please log in or sign up first to consult Jyotishi, your AI Astrologer.";

function mapReportRow(row: SupabaseReportRow): SavedJyotishReport {
  return {
    id: row.id,
    createdAt: row.created_at ?? new Date().toISOString(),
    birthDetails: {
      fullName: row.full_name,
      dateOfBirth: row.birth_date,
      birthTime: row.birth_time ?? "",
      timeUnknown: Boolean(row.birth_time_unknown),
      placeOfBirth: row.birth_place,
    },
    reportText: row.report_content,
  };
}

function mapChatRow(row: SupabaseChatMessageRow): ChatMessage {
  return {
    id: row.id,
    role: row.role,
    content: row.content,
    createdAt: row.created_at ?? new Date().toISOString(),
  };
}

function Brand() {
  return (
    <span className="logo">
      <img
        className="logo-img"
        src="/Kundli AI  Logo.png"
        alt="Kundli AI"
        width={1983}
        height={793}
        decoding="async"
        fetchPriority="high"
      />
    </span>
  );
}

function Index() {
  const { user, signOut } = useAuth();
  const userId = user?.id ?? null;

  const [entry, setEntry] = useState<Entry>(null);
  const [menu, setMenu] = useState(false);
  const [preview, setPreview] = useState("report");
  const [active, setActive] = useState("Home");

  // Auth modal & Jyotishi gate state
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signup");
  const [authNotice, setAuthNotice] = useState("");
  const [inlineNotice, setInlineNotice] = useState("");
  const pendingJyotishiRef = useRef(false);

  // Strict per-user in-memory state (populated exclusively from Supabase rows for user.id)
  const [reports, setReports] = useState<SavedJyotishReport[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [activeReport, setActiveReport] = useState<SavedJyotishReport | null>(null);
  const [savedBirthDetails, setSavedBirthDetails] = useState<BirthDetails | null>(null);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState("");
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    let activeLoad = true;

    if (!userId) {
      setReports([]);
      setChatMessages([]);
      setActiveReport(null);
      setSavedBirthDetails(null);
      setDataError("");
      setDataLoading(false);
      setChatOpen(false);
      return;
    }

    setReports([]);
    setChatMessages([]);
    setActiveReport(null);
    setSavedBirthDetails(null);
    setInlineNotice("");
    setAuthNotice("");
    setDataError("");

    if (!isSupabaseConfigured) {
      return;
    }

    setDataLoading(true);
    void Promise.all([fetchUserReports(userId), fetchUserChatMessages(userId)])
      .then(([reportRows, chatRows]) => {
        if (!activeLoad) return;
        const mappedReports = reportRows.map(mapReportRow);
        const mappedChats = chatRows.map(mapChatRow);
        setReports(mappedReports);
        setChatMessages(mappedChats);
        setActiveReport(mappedReports[0] ?? null);
        setSavedBirthDetails(mappedReports[0]?.birthDetails ?? null);
      })
      .catch((err) => {
        if (!activeLoad) return;
        setDataError(
          err instanceof Error
            ? err.message
            : "Could not load your saved Supabase reports and messages.",
        );
      })
      .finally(() => {
        if (activeLoad) setDataLoading(false);
      });

    return () => {
      activeLoad = false;
    };
  }, [userId]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const openAuth = (mode: AuthMode, notice = "") => {
    setAuthMode(mode);
    setAuthNotice(notice);
    setAuthOpen(true);
  };

  const handleAuthSuccess = () => {
    setAuthNotice("");
    setInlineNotice("");
    if (pendingJyotishiRef.current) {
      pendingJyotishiRef.current = false;
      setActive("AI Astrologer");
      setChatOpen(true);
      return;
    }
    setActive("Home");
    scrollToSection("home");
  };

  const handleLogout = async () => {
    pendingJyotishiRef.current = false;
    setChatOpen(false);
    setReports([]);
    setChatMessages([]);
    setActiveReport(null);
    setSavedBirthDetails(null);
    setAuthNotice("");
    setInlineNotice("");
    setDataError("");
    setMenu(false);
    setActive("Home");
    try {
      await signOut();
    } catch {
      // Clear local state regardless so no data stays visible on screen.
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openJyotishi = () => {
    setMenu(false);
    if (!user) {
      pendingJyotishiRef.current = true;
      setInlineNotice(JYOTISHI_LOGIN_PROMPT);
      scrollToSection("account");
      openAuth("login", JYOTISHI_LOGIN_PROMPT);
      return;
    }
    setActive("AI Astrologer");
    setChatOpen(true);
  };

  const handleReportGenerated = async (report: SavedJyotishReport) => {
    setActiveReport(report);
    setSavedBirthDetails(report.birthDetails);
    setDataError("");

    if (!userId || !isSupabaseConfigured) {
      return;
    }

    try {
      const inserted = await insertUserReport({
        user_id: userId,
        full_name: report.birthDetails.fullName,
        birth_date: report.birthDetails.dateOfBirth,
        birth_time: report.birthDetails.timeUnknown ? null : report.birthDetails.birthTime || null,
        birth_time_unknown: report.birthDetails.timeUnknown,
        birth_place: report.birthDetails.placeOfBirth,
        report_content: report.reportText,
      });
      const persisted = mapReportRow(inserted);
      setActiveReport(persisted);
      setReports((prev) => [persisted, ...prev.filter((r) => r.id !== persisted.id)]);
    } catch (err) {
      setDataError(
        err instanceof Error
          ? `Report generated, but could not save to Supabase: ${err.message}`
          : "Report generated, but could not save to Supabase.",
      );
    }
  };

  const handleDeleteReport = async (reportId: string) => {
    if (!userId || !isSupabaseConfigured) return;
    try {
      await deleteUserReport(userId, reportId);
      setReports((prev) => {
        const next = prev.filter((item) => item.id !== reportId);
        if (activeReport?.id === reportId) {
          setActiveReport(next[0] ?? null);
          setSavedBirthDetails(next[0]?.birthDetails ?? null);
        }
        return next;
      });
    } catch (err) {
      setDataError(err instanceof Error ? err.message : "Could not delete this report.");
    }
  };

  const handleOpenSavedReport = (report: SavedJyotishReport) => {
    setActiveReport(report);
    setSavedBirthDetails(report.birthDetails);
    setActive("Jyotish Report");
    scrollToSection("jyotish-report");
  };

  const handleAppendChatMessage = async (role: "user" | "assistant", content: string) => {
    const optimistic: ChatMessage = {
      id: makeId("msg"),
      role,
      content,
      createdAt: new Date().toISOString(),
    };
    setChatMessages((prev) => [...prev, optimistic]);

    if (!userId || !isSupabaseConfigured) return;

    try {
      const saved = await insertUserChatMessage({
        user_id: userId,
        role,
        content,
      });
      const mapped = mapChatRow(saved);
      setChatMessages((prev) => prev.map((m) => (m.id === optimistic.id ? mapped : m)));
    } catch (err) {
      setDataError(
        err instanceof Error ? `Message could not be saved: ${err.message}` : "Message save failed.",
      );
    }
  };

  const handleClearChatHistory = async () => {
    setChatMessages([]);
    if (!userId || !isSupabaseConfigured) return;
    try {
      await deleteUserChatMessages(userId);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : "Could not clear chat history.");
    }
  };

  const navItems = user
    ? ["Home", "Jyotish Report", "AI Astrologer", "Saved History", "How It Works"]
    : ["Home", "Jyotish Report", "AI Astrologer", "How It Works"];

  const navigate = (label: string) => {
    setMenu(false);
    setActive(label);
    if (label === "AI Astrologer") {
      openJyotishi();
      return;
    }
    const targetId =
      label === "Home"
        ? "home"
        : label === "Jyotish Report"
          ? "jyotish-report"
          : label === "Saved History"
            ? "saved-history"
            : "how-it-works";
    scrollToSection(targetId);
  };

  return (
    <div>
      <header className="site-nav">
        <div className="site-container flex h-full items-center justify-between gap-5">
          <Button asChild variant="nav" className="h-auto p-0">
            <a href="#home" aria-label="Kundli AI home">
              <Brand />
            </a>
          </Button>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navItems.map((label) => (
              <Button
                key={label}
                variant="nav"
                className="relative"
                data-active={active === label}
                onClick={() => navigate(label)}
              >
                {label}
              </Button>
            ))}
          </nav>
          {user ? (
            <div className="hidden items-center gap-3 lg:flex">
              <div className="user-chip" title={user.email}>
                <span className="user-avatar">
                  <User />
                </span>
                <span className="user-name">{user.name.split(" ")[0]}</span>
              </div>
              <Button variant="celestial" className="text-xs" onClick={() => void handleLogout()}>
                <LogOut />
                Log Out
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Button
                variant="nav"
                className="text-xs"
                onClick={() => {
                  pendingJyotishiRef.current = false;
                  openAuth("login");
                }}
              >
                Log In
              </Button>
              <Button
                variant="celestial"
                className="text-xs"
                onClick={() => {
                  pendingJyotishiRef.current = false;
                  openAuth("signup");
                }}
              >
                Sign Up <ArrowUpRight />
              </Button>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((label) => (
              <Button
                variant="nav"
                className="justify-start"
                key={label}
                onClick={() => navigate(label)}
              >
                {label}
              </Button>
            ))}
            {user ? (
              <div className="mobile-auth">
                <div className="user-chip" title={user.email}>
                  <span className="user-avatar">
                    <User />
                  </span>
                  <span className="user-name">{user.name}</span>
                </div>
                <Button
                  variant="celestial"
                  className="mt-2 w-full"
                  onClick={() => void handleLogout()}
                >
                  <LogOut />
                  Log Out
                </Button>
              </div>
            ) : (
              <div className="mobile-auth">
                <Button
                  variant="cosmic"
                  className="w-full"
                  onClick={() => {
                    pendingJyotishiRef.current = false;
                    openAuth("signup");
                    setMenu(false);
                  }}
                >
                  Create account <ArrowRight />
                </Button>
                <Button
                  variant="nav"
                  className="w-full justify-start"
                  onClick={() => {
                    pendingJyotishiRef.current = false;
                    openAuth("login");
                    setMenu(false);
                  }}
                >
                  Log in
                </Button>
              </div>
            )}
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="hero">
          <img
            className="hero-art"
            src={cosmicArt}
            alt="Purple star-filled cosmos"
            width={1920}
            height={1088}
            fetchPriority="high"
          />
          <VedicWheel />
          <div className="site-container">
            <div className="hero-copy">
              <div className="eyebrow">
                <Star /> Ancient wisdom. New possibilities.
              </div>
              <h1>
                Discover Yourself
                <br />
                Through the <span className="text-cosmic">Stars</span>
                <br />
                and <span className="text-cosmic">Vedic Wisdom.</span>
              </h1>
              <p className="hero-description">
                Explore your Janma Rashi, Nakshatra, and Vimshottari Dasha through a detailed
                Astrology Jyotish Report and consult Jyotishi, your animated Vedic AI Astrologer.
              </p>
              <div className="hero-actions">
                <Button
                  variant="cosmic"
                  size="hero"
                  onClick={() => scrollToSection("jyotish-report")}
                >
                  <Sparkles />
                  Generate My Report <ArrowUpRight />
                </Button>
                <Button variant="celestial" size="hero" onClick={openJyotishi}>
                  <MessageCircle />
                  Meet Your AI Astrologer
                </Button>
              </div>
              <p className="hero-caption">
                <ShieldCheck />
                Authentic Vedic Jyotish. Private Supabase accounts. Your journey, at your pace.
              </p>
            </div>
          </div>
          <div className="orbit-caption">Drag the 3D Rashi Chakra</div>
        </section>

        <div className="site-container trust-strip">
          <span>
            <Orbit />
            Rooted in Vedic Jyotish
          </span>
          <span>
            <Fingerprint />
            Janma Rashi &amp; Nakshatra
          </span>
          <span>
            <Clock />
            Private account history
          </span>
          <span>
            <Heart />
            Guidance without fear
          </span>
        </div>

        <section id="account" className="account-section account-section-top">
          <div className="site-container">
            <div className="account-bar">
              {user ? (
                <>
                  <div className="text-left">
                    <div className="eyebrow">
                      <Orbit /> Your Personal Dashboard
                    </div>
                    <h2>Welcome back, {user.name.split(" ")[0]}.</h2>
                    <p>
                      {reports.length} saved report{reports.length === 1 ? "" : "s"} ·{" "}
                      {chatMessages.length} saved message{chatMessages.length === 1 ? "" : "s"}
                    </p>
                    {dataError && (
                      <p className="form-error mt-2" role="alert">
                        {dataError}
                      </p>
                    )}
                  </div>
                  <div className="account-actions account-actions-inline">
                    <Button variant="cosmic" onClick={() => scrollToSection("jyotish-report")}>
                      <Sparkles /> Generate My Report
                    </Button>
                    <Button variant="celestial" onClick={openJyotishi}>
                      <MessageCircle /> Consult Jyotishi
                    </Button>
                    <Button variant="nav" onClick={() => scrollToSection("saved-history")}>
                      <Clock /> Saved History
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-left">
                    <div className="eyebrow">
                      <Orbit /> Your Next Chapter
                    </div>
                    <h2>Sign in to save your Jyotish journey.</h2>
                    <p>
                      Create an account or log in to auto-save your Astrology Jyotish Reports and
                      consult Jyotishi with your chart history synced securely.
                    </p>
                    {inlineNotice && (
                      <p className="auth-notice mt-3 max-w-xl" role="status">
                        {inlineNotice}
                      </p>
                    )}
                  </div>
                  <div className="account-actions account-actions-inline">
                    <Button
                      variant="cosmic"
                      size="hero"
                      onClick={() => {
                        pendingJyotishiRef.current = false;
                        openAuth("signup");
                      }}
                    >
                      Sign up with email <ArrowRight />
                    </Button>
                    <Button
                      variant="celestial"
                      size="hero"
                      onClick={() => {
                        pendingJyotishiRef.current = false;
                        openAuth("login");
                      }}
                    >
                      Log in <ArrowUpRight />
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <JyotishReportSection
          key={`report-${userId ?? "guest"}`}
          isLoggedIn={Boolean(user)}
          savedBirthDetails={user ? savedBirthDetails : null}
          activeReport={activeReport}
          onReportGenerated={handleReportGenerated}
          onDiscussWithJyotishi={openJyotishi}
          onClearActiveReport={() => setActiveReport(null)}
          onPromptLogin={() => {
            pendingJyotishiRef.current = false;
            openAuth("signup");
          }}
        />

        {user && (
          <SavedHistorySection
            key={`history-${userId ?? "guest"}`}
            userName={user.name}
            reports={reports}
            chatMessages={chatMessages}
            activeReportId={activeReport?.id ?? null}
            loading={dataLoading}
            onOpenReport={handleOpenSavedReport}
            onDeleteReport={(id) => void handleDeleteReport(id)}
            onOpenChat={openJyotishi}
            onClearChatHistory={() => void handleClearChatHistory()}
          />
        )}

        <section id="free-tools" className="section site-container">
          <div className="section-heading">
            <div className="eyebrow">A little curiosity. A deeper connection.</div>
            <h2>Two paths to Vedic self-discovery.</h2>
            <p>Start with your Jyotish blueprint. Continue your conversation with Jyotishi.</p>
          </div>
          <div className="tools-grid">
            <article className="tool-card">
              <div className="flex items-center justify-between">
                <div className="tool-icon">
                  <Sparkles />
                </div>
                <span className="free-badge">✦ VEDIC REPORT</span>
              </div>
              <h3>Astrology Jyotish Report</h3>
              <p>
                Receive an authentic Vedic reading grounded in your birth date, approximate time,
                and place of birth — auto-saved to your private account when logged in.
              </p>
              <ul>
                {[
                  "Janma Rashi, Lagna, Nakshatra & Pada, Tithi / Paksha",
                  "Graha Sthiti & Current Vimshottari Dasha overview",
                  "Career, Health, Relationships & Vedic Upaya",
                ].map((text) => (
                  <li key={text}>
                    <Check />
                    {text}
                  </li>
                ))}
              </ul>
              <Button
                variant="cosmic"
                size="hero"
                onClick={() => scrollToSection("jyotish-report")}
              >
                Generate My Report <ArrowRight />
              </Button>
            </article>

            <article className="tool-card cyan-card">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <JyotishiAvatar size="sm" />
                  <span className="jyotishi-card-badge">Jyotishi • Vedic AI Astrologer</span>
                </div>
                <span className="free-badge">✦ GEMINI AI CHAT</span>
              </div>
              <h3>Meet Your AI Astrologer</h3>
              <p>
                Consult Jyotishi, your warm Vedic AI Astrologer who remembers your saved birth
                details and Jyotish reports across every conversation.
              </p>
              <ul>
                {[
                  "Remembers your Rashi, Nakshatra & Dasha automatically",
                  "Private chat history stored per Supabase user account",
                  "Career, relationships, health & thoughtful Upaya",
                ].map((text) => (
                  <li key={text}>
                    <Check />
                    {text}
                  </li>
                ))}
              </ul>
              <Button variant="celestial" size="hero" onClick={openJyotishi}>
                Meet Your AI Astrologer <ArrowRight />
              </Button>
            </article>
          </div>
        </section>

        <section className="section band">
          <div className="site-container">
            <div className="section-heading">
              <div className="eyebrow">Not just predictions. Perspective.</div>
              <h2>Cosmic wisdom. Human at heart.</h2>
              <p>Made for your curiosity, with clarity and care at every step.</p>
            </div>
            <div className="benefits">
              {[
                {
                  icon: Fingerprint,
                  title: "Authentic Jyotish blueprint",
                  text: "Grounded in Janma Rashi, Lagna, Nakshatra, and Vimshottari Dasha traditions.",
                },
                {
                  icon: Compass,
                  title: "Wisdom, made simple",
                  text: "Classical Sanskrit concepts explained in language that feels clear and familiar.",
                },
                {
                  icon: MessageCircle,
                  title: "Space for your questions",
                  text: "Consult Jyotishi anytime with your saved Vedic chart already in context.",
                },
                {
                  icon: Globe2,
                  title: "Wherever life takes you",
                  text: "A calm, responsive experience on your phone, tablet, or computer.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <Icon className="benefit-icon" strokeWidth={1.4} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section site-container">
          <div className="section-heading">
            <div className="eyebrow">Your journey, simplified</div>
            <h2>A little about you. A world to explore.</h2>
            <p>Three simple steps towards a fresh Vedic perspective.</p>
          </div>
          <div className="steps">
            {[
              [
                "01",
                "Share your birth details",
                "Enter your name, date of birth, approximate birth time (or mark unknown), and birthplace.",
              ],
              [
                "02",
                "Generate your Jyotish report",
                "Explore your Janma Rashi, Lagna, Nakshatra, Vimshottari Dasha, life themes, and Upaya.",
              ],
              [
                "03",
                "Consult Jyotishi anytime",
                "Log in to keep your reports and chat history saved privately in your account.",
              ],
            ].map(([number, title, text]) => (
              <div className="step" key={number}>
                <div className="step-number">{number}</div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section band">
          <div className="site-container preview-layout">
            <div className="preview-copy">
              <div className="eyebrow">
                <Star /> A glimpse of your journey
              </div>
              <h2>
                Classical wisdom.
                <br />
                <span className="text-cosmic">Meaningful clarity.</span>
              </h2>
              <p>
                A Vedic chart opens a door for reflection. A conversation with Jyotishi brings
                ancient principles into everyday life.
              </p>
              <Button variant="celestial" onClick={() => scrollToSection("jyotish-report")}>
                Generate your own report <ArrowUpRight />
              </Button>
            </div>
            <div className="preview-panel">
              <div className="preview-tabs">
                <Button
                  variant="nav"
                  aria-pressed={preview === "report"}
                  onClick={() => setPreview("report")}
                >
                  <Sparkles />
                  Jyotish report
                </Button>
                <Button
                  variant="nav"
                  aria-pressed={preview === "chat"}
                  onClick={() => setPreview("chat")}
                >
                  <MessageCircle />
                  Jyotishi chat
                </Button>
              </div>
              <div className="sample-label">Illustrative example · Authentic Vedic Jyotish</div>
              {preview === "report" ? (
                <>
                  <div className="vedic-preview-grid">
                    <div className="vedic-preview-stat">
                      <span className="vedic-stat-label">Janma Rashi</span>
                      <strong>Vrishabha</strong>
                      <span className="vedic-stat-sub">Moon Sign · Earth Element</span>
                    </div>
                    <div className="vedic-preview-stat">
                      <span className="vedic-stat-label">Nakshatra</span>
                      <strong>Rohini · Pada 2</strong>
                      <span className="vedic-stat-sub">Birth Star · Chandra Ruled</span>
                    </div>
                    <div className="vedic-preview-stat vedic-preview-stat-wide">
                      <span className="vedic-stat-label">Vimshottari Dasha</span>
                      <strong>Guru Mahadasha · Shani Antardasha</strong>
                      <span className="vedic-stat-sub">
                        Traditional cycle of steady learning, responsibility, and inner growth
                      </span>
                    </div>
                  </div>
                  <h4>Grounded Grace &amp; Steady Purpose</h4>
                  <p>
                    In Vedic Jyotish, Vrishabha Rashi paired with Rohini Nakshatra reflects patience,
                    creativity, and emotional steadiness. A Guru–Shani Dasha invites thoughtful
                    planning alongside grounded daily Upaya.
                  </p>
                </>
              ) : (
                <>
                  <div className="sample-question">
                    How should I focus my energy during Guru Mahadasha?
                  </div>
                  <div className="sample-answer">
                    <JyotishiAvatar size="sm" className="shrink-0" />
                    <p>
                      Namaste. During Guru Mahadasha alongside Rohini Nakshatra themes, steady
                      study, ethical leadership, and nurturing relationships bring lasting balance.
                      Would you like gentle daily Upaya aligned with your chart?
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer site-container">
        <div className="footer-top">
          <div>
            <Brand />
            <p>
              Ancient Vedic wisdom meets a new perspective.
              <br />A thoughtful space to explore the universe within.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              <Button variant="nav" onClick={() => scrollToSection("jyotish-report")}>
                Generate My Report
              </Button>
              <Button variant="nav" onClick={openJyotishi}>
                Meet Jyotishi
              </Button>
              {user && (
                <Button variant="nav" onClick={() => scrollToSection("saved-history")}>
                  Saved History
                </Button>
              )}
              <Button variant="nav" onClick={() => navigate("How It Works")}>
                How It Works
              </Button>
            </div>
          </div>
          <div>
            <h3>Kundli AI</h3>
            <div className="footer-links">
              {(
                [
                  ["About", "about"],
                  ["Contact", "contact"],
                  ["Terms of Service", "terms"],
                ] as const
              ).map(([label, action]) => (
                <Button variant="nav" key={label} onClick={() => setEntry(action)}>
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Kundli AI. Made for your journey.</span>
          <span>
            Vedic astrology is a traditional framework for reflection, not a scientifically
            established method of prediction. Your future is yours to shape.
          </span>
        </div>
      </footer>

      <KundliEntry entry={entry} onChange={setEntry} />

      <AuthDialog
        open={authOpen}
        mode={authMode}
        onOpenChange={(open) => {
          setAuthOpen(open);
          if (!open && !user) {
            setAuthNotice("");
          }
        }}
        onModeChange={setAuthMode}
        {...(authNotice ? { notice: authNotice } : {})}
        onAuthSuccess={handleAuthSuccess}
      />

      {user && (
        <JyotishiChatDialog
          key={`chat-${userId ?? "guest"}`}
          open={chatOpen}
          onOpenChange={setChatOpen}
          userName={user.name}
          birthDetails={savedBirthDetails}
          reports={reports}
          messages={chatMessages}
          onAppendMessage={handleAppendChatMessage}
          onClearHistory={handleClearChatHistory}
        />
      )}
    </div>
  );
}
