import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  Copy,
  Check,
  MapPin,
  MessageCircle,
  RefreshCw,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { JyotishiAvatar } from "@/components/jyotishi-avatar";
import { FormattedText } from "@/components/formatted-text";
import {
  makeId,
  type BirthDetails,
  type SavedJyotishReport,
} from "@/lib/jyotish-storage";
import { calculateNumbers } from "@/lib/numerology";
import {
  buildJyotishReportMessages,
  callPollinations,
  PollinationsError,
} from "@/lib/pollinations";

interface JyotishReportSectionProps {
  isLoggedIn: boolean;
  savedBirthDetails: BirthDetails | null;
  activeReport: SavedJyotishReport | null;
  onReportGenerated: (report: SavedJyotishReport) => void;
  onDiscussWithJyotishi: () => void;
  onClearActiveReport: () => void;
  onPromptLogin: () => void;
}

export function JyotishReportSection({
  isLoggedIn,
  savedBirthDetails,
  activeReport,
  onReportGenerated,
  onDiscussWithJyotishi,
  onClearActiveReport,
  onPromptLogin,
}: JyotishReportSectionProps) {
  const [fullName, setFullName] = useState(savedBirthDetails?.fullName ?? "");
  const [dateOfBirth, setDateOfBirth] = useState(savedBirthDetails?.dateOfBirth ?? "");
  const [birthTime, setBirthTime] = useState(savedBirthDetails?.birthTime ?? "");
  const [timeUnknown, setTimeUnknown] = useState(savedBirthDetails?.timeUnknown ?? false);
  const [placeOfBirth, setPlaceOfBirth] = useState(savedBirthDetails?.placeOfBirth ?? "");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync form inputs only when the logged-in user's own saved birth details arrive.
  useEffect(() => {
    setFullName(savedBirthDetails?.fullName ?? "");
    setDateOfBirth(savedBirthDetails?.dateOfBirth ?? "");
    setBirthTime(savedBirthDetails?.birthTime ?? "");
    setTimeUnknown(savedBirthDetails?.timeUnknown ?? false);
    setPlaceOfBirth(savedBirthDetails?.placeOfBirth ?? "");
  }, [savedBirthDetails]);

  const runGeneration = async () => {
    const trimmedName = fullName.trim();
    const trimmedPlace = placeOfBirth.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      setIsRateLimited(false);
      return;
    }
    if (!dateOfBirth) {
      setError("Please select your date of birth.");
      setIsRateLimited(false);
      return;
    }
    if (trimmedPlace.length < 2) {
      setError("Please enter your place of birth (City, State, Country).");
      setIsRateLimited(false);
      return;
    }

    let numerology: { lifePath: number; birthNumber: number } | null = null;
    try {
      numerology = calculateNumbers(dateOfBirth);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please enter a valid date of birth.");
      setIsRateLimited(false);
      return;
    }

    const birthDetails: BirthDetails = {
      fullName: trimmedName,
      dateOfBirth,
      birthTime: timeUnknown ? "" : birthTime,
      timeUnknown,
      placeOfBirth: trimmedPlace,
    };

    setError("");
    setIsRateLimited(false);
    setCopied(false);
    setGenerating(true);

    try {
      const messages = buildJyotishReportMessages(birthDetails, numerology);
      const reportText = await callPollinations(messages);
      const newReport: SavedJyotishReport = {
        id: makeId("report"),
        createdAt: new Date().toISOString(),
        birthDetails,
        reportText,
        numerology,
      };
      onReportGenerated(newReport);
    } catch (err) {
      if (err instanceof PollinationsError) {
        setError(err.message);
        setIsRateLimited(err.isRateLimit);
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while consulting the stars. Please try again.",
        );
        setIsRateLimited(false);
      }
    } finally {
      setGenerating(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void runGeneration();
  };

  const handleCopy = async () => {
    if (!activeReport) return;
    const header = [
      `Astrology Jyotish Report — ${activeReport.birthDetails.fullName}`,
      `Date of Birth: ${activeReport.birthDetails.dateOfBirth}`,
      `Birth Time: ${
        activeReport.birthDetails.timeUnknown
          ? "Unknown (approximate)"
          : activeReport.birthDetails.birthTime || "Not specified"
      }`,
      `Place of Birth: ${activeReport.birthDetails.placeOfBirth}`,
      activeReport.numerology
        ? `Life Path: ${activeReport.numerology.lifePath} | Birth Number: ${activeReport.numerology.birthNumber}`
        : "",
      "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(`${header}\n${activeReport.reportText}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Copy is unavailable in this browser. You can select and copy the report text.");
    }
  };

  return (
    <section id="jyotish-report" className="section band">
      <div className="site-container">
        <div className="section-heading">
          <div className="eyebrow">
            <Sparkles /> Vedic Jyotish Blueprint
          </div>
          <h2>Generate My Report</h2>
          <p>
            Share your birth details to receive a structured Astrology Jyotish Report covering
            Janma Rashi, Lagna, Nakshatra, Dasha, life themes, and traditional Upaya.
          </p>
        </div>

        <div className="jyotish-workspace">
          <form className="jyotish-form-card" onSubmit={handleSubmit} noValidate>
            <div className="jyotish-form-head">
              <h3>Your Birth Details</h3>
              {isLoggedIn && (
                <span className="free-badge">✦ AUTO-SAVED TO YOUR PROFILE</span>
              )}
            </div>

            <div className="jyotish-form-grid">
              <label className="form-field m-0" htmlFor="jyotish-name">
                <span className="field-label">
                  <User className="size-3.5" /> Full Name *
                </span>
                <input
                  id="jyotish-name"
                  type="text"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  maxLength={100}
                  disabled={generating}
                />
              </label>

              <label className="form-field m-0" htmlFor="jyotish-dob">
                <span className="field-label">
                  <Calendar className="size-3.5" /> Date of Birth *
                </span>
                <input
                  id="jyotish-dob"
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  disabled={generating}
                />
              </label>

              <div className="form-field m-0">
                <label className="field-label" htmlFor="jyotish-time">
                  <Clock className="size-3.5" /> Approximate Birth Time
                </label>
                <input
                  id="jyotish-time"
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  disabled={generating || timeUnknown}
                />
                <label className="time-unknown-toggle">
                  <Checkbox
                    checked={timeUnknown}
                    onCheckedChange={(checked) => {
                      const next = Boolean(checked);
                      setTimeUnknown(next);
                      if (next) setBirthTime("");
                    }}
                    disabled={generating}
                  />
                  <span>Exact birth time is unknown</span>
                </label>
                {timeUnknown && (
                  <p className="time-unknown-note">
                    Without exact birth time, Janma Rashi &amp; Nakshatra themes are still explored,
                    while Lagna (Ascendant) and house positions will be noted as approximate.
                  </p>
                )}
              </div>

              <label className="form-field m-0" htmlFor="jyotish-place">
                <span className="field-label">
                  <MapPin className="size-3.5" /> Place of Birth (City / State / Country) *
                </span>
                <input
                  id="jyotish-place"
                  type="text"
                  value={placeOfBirth}
                  onChange={(e) => setPlaceOfBirth(e.target.value)}
                  placeholder="e.g., Pune, Maharashtra, India"
                  maxLength={140}
                  disabled={generating}
                />
              </label>
            </div>

            {error && (
              <div className="jyotish-alert" role="alert">
                <p>{error}</p>
                {isRateLimited && (
                  <Button
                    type="button"
                    variant="celestial"
                    size="sm"
                    onClick={() => void runGeneration()}
                    disabled={generating}
                  >
                    <RefreshCw /> Retry
                  </Button>
                )}
              </div>
            )}

            <div className="jyotish-form-actions">
              <Button
                variant="cosmic"
                size="hero"
                type="submit"
                disabled={generating}
                className="w-full sm:w-auto"
              >
                {generating ? (
                  <>Consulting the stars…</>
                ) : (
                  <>
                    Generate My Report <ArrowRight />
                  </>
                )}
              </Button>
              {!isLoggedIn && (
                <button
                  type="button"
                  className="auth-link text-xs"
                  onClick={onPromptLogin}
                >
                  Log in or sign up to auto-save reports privately
                </button>
              )}
            </div>
          </form>

          {generating && (
            <div className="jyotish-loading-card" role="status" aria-live="polite">
              <JyotishiAvatar size="lg" thinking />
              <h3>Consulting the stars…</h3>
              <p>
                Jyotishi is reading your birth blueprint — Janma Rashi, Lagna, Nakshatra,
                Graha Sthiti, and Vimshottari Dasha.
              </p>
            </div>
          )}

          {!generating && activeReport && (
            <article className="jyotish-report-card">
              <div className="jyotish-report-header">
                <div className="flex items-center gap-4">
                  <JyotishiAvatar size="sm" />
                  <div>
                    <div className="eyebrow">Astrology Jyotish Report</div>
                    <h3>{activeReport.birthDetails.fullName}</h3>
                    <p className="report-meta">
                      {activeReport.birthDetails.dateOfBirth} ·{" "}
                      {activeReport.birthDetails.timeUnknown
                        ? "Time unknown (approximate)"
                        : activeReport.birthDetails.birthTime || "Time not specified"}{" "}
                      · {activeReport.birthDetails.placeOfBirth}
                    </p>
                  </div>
                </div>
                {activeReport.numerology && (
                  <div className="report-numbers">
                    <div>
                      <strong>{activeReport.numerology.lifePath}</strong>
                      <span>Life Path</span>
                    </div>
                    <div>
                      <strong>{activeReport.numerology.birthNumber}</strong>
                      <span>Birth No.</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="jyotish-report-body">
                <FormattedText text={activeReport.reportText} />
              </div>

              <div className="jyotish-report-footer">
                <Button variant="cosmic" onClick={onDiscussWithJyotishi}>
                  <MessageCircle /> Discuss With Jyotishi
                </Button>
                <Button variant="celestial" onClick={() => void handleCopy()}>
                  {copied ? <Check /> : <Copy />}
                  {copied ? "Copied" : "Copy Report"}
                </Button>
                <Button variant="ghost" onClick={onClearActiveReport}>
                  New Reading
                </Button>
                {isLoggedIn ? (
                  <span className="report-saved-note">
                    Saved privately to your account ·{" "}
                    {new Date(activeReport.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                ) : (
                  <button
                    type="button"
                    className="auth-link text-xs"
                    onClick={onPromptLogin}
                  >
                    Sign in to save future reports to your private profile
                  </button>
                )}
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
