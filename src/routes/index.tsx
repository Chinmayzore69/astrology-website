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
  Hash,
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
  createEmptyUserData,
  deleteChatForUser,
  deleteReportForUser,
  loadUserJyotishData,
  saveReportForUser,
  upsertChatForUser,
  type ChatConversation,
  type SavedJyotishReport,
  type UserJyotishData,
} from "@/lib/jyotish-storage";
import cosmicArt from "@/assets/cosmic-background.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kundli AI — Discover yourself through stars and numbers" },
      {
        name: "description",
        content:
          "Generate your personalized Astrology Jyotish Report and consult Jyotishi, your Vedic AI Astrologer, with Kundli AI.",
      },
      { property: "og:title", content: "Kundli AI — Discover yourself through stars and numbers" },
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

const EMPTY_GUEST_DATA: UserJyotishData = {
  version: 1,
  userKey: "",
  birthDetails: null,
  reports: [],
  chats: [],
};

const JYOTISHI_LOGIN_PROMPT =
  "Please log in or sign up first to consult Jyotishi, your AI Astrologer.";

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
  const userKey = user ? user.email.trim().toLowerCase() : null;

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

  // Per-user isolated state (cleared immediately on logout or user switch)
  const [userData, setUserData] = useState<UserJyotishData>(EMPTY_GUEST_DATA);
  const [activeReport, setActiveReport] = useState<SavedJyotishReport | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Strictly load ONLY the active logged-in user's isolated data whenever identity changes.
  useEffect(() => {
    if (!userKey) {
      setUserData(EMPTY_GUEST_DATA);
      setActiveReport(null);
      setActiveChatId(null);
      setChatOpen(false);
      return;
    }
    const loaded = loadUserJyotishData(userKey);
    setUserData(loaded);
    setActiveReport(loaded.reports[0] ?? null);
    setActiveChatId(loaded.chats[0]?.id ?? null);
    setInlineNotice("");
    setAuthNotice("");
  }, [userKey]);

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
    // Go directly to the main home/dashboard section (no extra onboarding page).
    setActive("Home");
    scrollToSection("home");
  };

  const handleLogout = () => {
    // Immediately wipe all in-memory user data so zero state can leak to the next user.
    pendingJyotishiRef.current = false;
    setChatOpen(false);
    setActiveChatId(null);
    setActiveReport(null);
    setUserData(EMPTY_GUEST_DATA);
    setAuthNotice("");
    setInlineNotice("");
    setMenu(false);
    setActive("Home");
    signOut();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openJyotishi = (chatId?: string | null) => {
    setMenu(false);
    if (!user) {
      pendingJyotishiRef.current = true;
      setInlineNotice(JYOTISHI_LOGIN_PROMPT);
      scrollToSection("account");
      openAuth("login", JYOTISHI_LOGIN_PROMPT);
      return;
    }
    setActive("AI Astrologer");
    if (chatId !== undefined) {
      setActiveChatId(chatId);
    }
    setChatOpen(true);
  };

  const handleReportGenerated = (report: SavedJyotishReport) => {
    setActiveReport(report);
    if (!userKey) return;
    const saved = saveReportForUser(userKey, report);
    setUserData(saved);
  };

  const handleDeleteReport = (reportId: string) => {
    if (!userKey) return;
    const updated = deleteReportForUser(userKey, reportId);
    setUserData(updated);
    if (activeReport?.id === reportId) {
      setActiveReport(updated.reports[0] ?? null);
    }
  };

  const handleOpenSavedReport = (report: SavedJyotishReport) => {
    setActiveReport(report);
    setActive("Jyotish Report");
    scrollToSection("jyotish-report");
  };

  const handleUpsertChat = (chat: ChatConversation) => {
    if (!userKey) return;
    const updated = upsertChatForUser(userKey, chat);
    setUserData(updated);
  };

  const handleDeleteChat = (chatId: string) => {
    if (!userKey) return;
    const updated = deleteChatForUser(userKey, chatId);
    setUserData(updated);
    if (activeChatId === chatId) {
      setActiveChatId(updated.chats[0]?.id ?? null);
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

  const resolvedUserData = userKey ? userData : createEmptyUserData("guest");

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
              <Button variant="celestial" className="text-xs" onClick={handleLogout}>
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
                <Button variant="celestial" className="mt-2 w-full" onClick={handleLogout}>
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
                and <span className="text-cosmic">Numbers.</span>
              </h1>
              <p className="hero-description">
                Generate your personalized Astrology Jyotish Report and consult Jyotishi, your
                animated Vedic AI Astrologer, in one private cosmic workspace.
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
                <Button variant="celestial" size="hero" onClick={() => openJyotishi()}>
                  <MessageCircle />
                  Meet Your AI Astrologer
                </Button>
              </div>
              <p className="hero-caption">
                <ShieldCheck />
                Personalised Vedic insights. Strict private account separation. Your journey, at
                your pace.
              </p>
            </div>
          </div>
          <div className="orbit-caption">The universe within you</div>
        </section>

        <div className="site-container trust-strip">
          <span>
            <Orbit />
            Rooted in Vedic traditions
          </span>
          <span>
            <Fingerprint />
            Personalised to your journey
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

        {/* Login / Sign-Up & Dashboard Bar positioned immediately near the top */}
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
                      {resolvedUserData.reports.length} saved report
                      {resolvedUserData.reports.length === 1 ? "" : "s"} ·{" "}
                      {resolvedUserData.chats.length} Jyotishi conversation
                      {resolvedUserData.chats.length === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="account-actions account-actions-inline">
                    <Button
                      variant="cosmic"
                      onClick={() => scrollToSection("jyotish-report")}
                    >
                      <Sparkles /> Generate My Report
                    </Button>
                    <Button variant="celestial" onClick={() => openJyotishi()}>
                      <MessageCircle /> Consult Jyotishi
                    </Button>
                    <Button
                      variant="nav"
                      onClick={() => scrollToSection("saved-history")}
                    >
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
                      consult Jyotishi privately.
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

        {/* Generate My Report — Astrology Jyotish Report Section */}
        <JyotishReportSection
          key={`report-${userKey ?? "guest"}`}
          isLoggedIn={Boolean(user)}
          savedBirthDetails={user ? resolvedUserData.birthDetails : null}
          activeReport={activeReport}
          onReportGenerated={handleReportGenerated}
          onDiscussWithJyotishi={() => openJyotishi()}
          onClearActiveReport={() => setActiveReport(null)}
          onPromptLogin={() => {
            pendingJyotishiRef.current = false;
            openAuth("signup");
          }}
        />

        {/* Saved Reports & History — strictly visible ONLY when logged in */}
        {user && (
          <SavedHistorySection
            key={`history-${userKey ?? "guest"}`}
            userName={user.name}
            reports={resolvedUserData.reports}
            chats={resolvedUserData.chats}
            activeReportId={activeReport?.id ?? null}
            onOpenReport={handleOpenSavedReport}
            onDeleteReport={handleDeleteReport}
            onOpenChat={(chatId) => openJyotishi(chatId)}
            onDeleteChat={handleDeleteChat}
            onNewChat={() => openJyotishi(null)}
          />
        )}

        <section id="free-tools" className="section site-container">
          <div className="section-heading">
            <div className="eyebrow">A little curiosity. A deeper connection.</div>
            <h2>Two paths to knowing yourself.</h2>
            <p>Start with your Jyotish blueprint. Continue your conversation with Jyotishi.</p>
          </div>
          <div className="tools-grid">
            <article className="tool-card">
              <div className="flex items-center justify-between">
                <div className="tool-icon">
                  <Hash />
                </div>
                <span className="free-badge">✦ ASTROLOGY REPORT</span>
              </div>
              <span className="number-decoration" aria-hidden="true">
                7
              </span>
              <h3>Astrology Jyotish Report</h3>
              <p>
                Receive a structured Vedic reading grounded in your birth date, approximate time,
                and place of birth — auto-saved privately when logged in.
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
                <span className="free-badge">✦ LIVE AI CHAT</span>
              </div>
              <h3>Meet Your AI Astrologer</h3>
              <p>
                Consult Jyotishi, your warm Vedic AI Astrologer who remembers your saved birth
                details and Jyotish reports across every conversation.
              </p>
              <ul>
                {[
                  "Remembers your Rashi, Nakshatra & Dasha automatically",
                  "Private conversation history saved per account",
                  "Career, relationships, health & thoughtful Upaya",
                ].map((text) => (
                  <li key={text}>
                    <Check />
                    {text}
                  </li>
                ))}
              </ul>
              <Button variant="celestial" size="hero" onClick={() => openJyotishi()}>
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
                  title: "Uniquely your journey",
                  text: "Personalised Vedic reports and reflection, not one-size-fits-all horoscopes.",
                },
                {
                  icon: Compass,
                  title: "Wisdom, made simple",
                  text: "Traditional Jyotish concepts, explained in language that feels clear and familiar.",
                },
                {
                  icon: MessageCircle,
                  title: "Space for your questions",
                  text: "Consult Jyotishi anytime with your saved chart already in context.",
                },
                {
                  icon: Globe2,
                  title: "Wherever life takes you",
                  text: "A calm, accessible experience on your phone, tablet, or computer.",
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
            <p>Three simple steps towards a fresh perspective.</p>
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
                "Explore your Rashi, Lagna, Nakshatra, Dasha, life insights, and Vedic remedies.",
              ],
              [
                "03",
                "Consult Jyotishi anytime",
                "Log in to keep your reports saved privately and discuss them with Jyotishi in chat.",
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
                Small insights.
                <br />
                <span className="text-cosmic">Meaningful discoveries.</span>
              </h2>
              <p>
                A chart can be a starting point. A conversation with Jyotishi can open a new
                perspective. Take a look at what exploring with Kundli AI feels like.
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
                  <Hash />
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
              <div className="sample-label">Illustrative example · Not your personal result</div>
              {preview === "report" ? (
                <>
                  <div className="sample-numbers">
                    <div>
                      <strong>7</strong>
                      <span>Life Path Number</span>
                    </div>
                    <div>
                      <strong>3</strong>
                      <span>Birth Number</span>
                    </div>
                  </div>
                  <h4>The Seeker. The Expressive Soul.</h4>
                  <p>
                    Alongside traditional Janma Rashi, Nakshatra, and Vimshottari Dasha guidance,
                    your Jyotish report blends clear reflection prompts for career, well-being,
                    relationships, and gentle Upaya.
                  </p>
                </>
              ) : (
                <>
                  <div className="sample-question">
                    How should I focus my energy during this Dasha?
                  </div>
                  <div className="sample-answer">
                    <JyotishiAvatar size="sm" className="shrink-0" />
                    <p>
                      Namaste. Looking at your saved chart themes, steady creative discipline and
                      mindful communication support your growth best. Would you like to explore
                      career choices or simple daily Upaya next?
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
              Ancient wisdom meets a new perspective.
              <br />A thoughtful space to explore the universe within.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <div className="footer-links">
              <Button variant="nav" onClick={() => scrollToSection("jyotish-report")}>
                Generate My Report
              </Button>
              <Button variant="nav" onClick={() => openJyotishi()}>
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
            Astrology and numerology are traditional frameworks for reflection, not scientifically
            established predictions. Your future is yours to shape.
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
          key={`chat-${userKey ?? "guest"}`}
          open={chatOpen}
          onOpenChange={setChatOpen}
          userName={user.name}
          birthDetails={resolvedUserData.birthDetails}
          reports={resolvedUserData.reports}
          chats={resolvedUserData.chats}
          activeChatId={activeChatId}
          onSelectChat={setActiveChatId}
          onUpsertChat={handleUpsertChat}
          onDeleteChat={handleDeleteChat}
        />
      )}
    </div>
  );
}
