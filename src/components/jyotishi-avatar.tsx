import jyotishiPortrait from "@/assets/images/jyotishi_avatar_1797619565264.jpg";

interface JyotishiAvatarProps {
  size?: "sm" | "md" | "lg";
  thinking?: boolean;
  className?: string;
}

export function JyotishiAvatar({
  size = "md",
  thinking = false,
  className = "",
}: JyotishiAvatarProps) {
  return (
    <div
      className={`jyotishi-avatar jyotishi-avatar-${size} ${thinking ? "is-thinking" : ""} ${className}`}
      aria-hidden="true"
    >
      <span className="jyotishi-aura" />
      <span className="jyotishi-orbit-ring" />
      <div className="jyotishi-frame">
        <img
          src={jyotishiPortrait}
          alt="Jyotishi — Vedic AI Astrologer"
          className="jyotishi-img"
          decoding="async"
        />
      </div>
      {thinking && <span className="jyotishi-status-dot" />}
    </div>
  );
}
