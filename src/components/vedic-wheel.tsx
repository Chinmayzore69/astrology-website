import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { angularDelta, clampSpinSpeed, isSpinRingPoint, rashis } from "@/lib/vedic-wheel";

const grahas = ["सूर्य", "चन्द्र", "मंगल", "बुध", "गुरु", "शुक्र", "शनि", "राहु", "केतु"];

// Solid 3D depth rings forming the thick engraved edge of the cosmic medallion.
const DEPTH_LAYERS = Array.from({ length: 13 }, (_, idx) => {
  const z = -15 + idx * 2.5;
  const isBevel = idx === 0 || idx === 12 || idx === 1 || idx === 11;
  const isMidNeon = idx === 6;
  return { z, isBevel, isMidNeon, idx };
});

const DEFAULT_TILT_X = 16;
const DEFAULT_TILT_Y = -12;
const BASE_SPIN_SPEED = 4.2; // degrees/sec magnitude
const FLICK_BOOST_SPEED = 54; // gentle impulse when tapping direction controls

const point = (radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: Number((300 + radius * Math.cos(angle)).toFixed(4)),
    y: Number((300 + radius * Math.sin(angle)).toFixed(4)),
  };
};

function RashiChakraArt({
  side,
  rotorRef,
}: {
  side: "front" | "back";
  rotorRef: RefObject<SVGGElement | null>;
}) {
  const baseId = `obsidianFace-${side}`;
  const rimId = `neonRimGrad-${side}`;
  const haloId = `coreHalo-${side}`;
  const isFront = side === "front";

  return (
    <svg className="vedic-wheel-svg" viewBox="0 0 600 600">
      {isFront && (
        <>
          <title id="vedic-wheel-title">3D Vedic Rashi Chakra medallion</title>
          <desc id="vedic-wheel-desc">
            Thick solid 3D cosmic medallion showing the twelve Hindu rashis from Mesha to Meena,
            sacred geometry, nine grahas, and an upright central Om symbol on both faces. Drag the
            outer rim to spin clockwise or counterclockwise, or drag the inner body to tilt across X
            and Y axes.
          </desc>
        </>
      )}
      <defs>
        <radialGradient id={baseId} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#2e1359" />
          <stop offset="48%" stopColor="#170933" />
          <stop offset="82%" stopColor="#0c041e" />
          <stop offset="100%" stopColor="#060212" />
        </radialGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff7ce5" />
          <stop offset="35%" stopColor="#b07cff" />
          <stop offset="68%" stopColor="#e84eff" />
          <stop offset="100%" stopColor="#ff9ce9" />
        </linearGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff7ce5" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#a855f7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0e0522" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="300" cy="300" r="294" fill={`url(#${baseId})`} />
      <circle
        cx="300"
        cy="300"
        r="292"
        fill="none"
        stroke={`url(#${rimId})`}
        strokeWidth="4"
        className="wheel-outer-rim"
      />
      <circle cx="300" cy="300" r="283" className="wheel-ring-violet" />

      <g className="wheel-rotor" ref={rotorRef}>
        {[276, 268, 253, 241, 185, 174, 139, 103].map((r, i) => (
          <circle
            key={r}
            cx="300"
            cy="300"
            r={r}
            className={
              i === 0 || i === 3
                ? "wheel-ring-pink"
                : i % 2 === 0
                  ? "wheel-ring-violet"
                  : "wheel-ring-magenta"
            }
          />
        ))}
        {Array.from({ length: 120 }, (_, i) => {
          const a = point(i % 5 === 0 ? 256 : 263, i * 3);
          const b = point(268, i * 3);
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={i % 5 === 0 ? "wheel-tick-pink" : "wheel-tick-violet"}
            />
          );
        })}
        {rashis.map(([hindi, latin, symbol, meaning], i) => {
          const angle = i * 30 - 90;
          const glyph = point(227, angle);
          const name = point(196, angle);
          const start = point(185, angle - 15);
          const end = point(253, angle - 15);
          const dot = point(276, angle);
          return (
            <g key={latin} className={`wheel-sign wheel-sign-${i % 3}`}>
              <title>{`${latin} — ${hindi} — ${meaning}`}</title>
              <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} className="wheel-divider" />
              <circle cx={dot.x} cy={dot.y} r="2.8" className="wheel-star-neon" />
              <text
                x={glyph.x}
                y={glyph.y}
                className="wheel-glyph-neon"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {`${symbol}\uFE0E`}
              </text>
              <text
                x={name.x}
                y={name.y}
                className="wheel-rashi-neon"
                textAnchor="middle"
                dominantBaseline="central"
                lang="hi"
              >
                {hindi}
              </text>
            </g>
          );
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const p = point(103, i * 30 - 90);
          return <circle key={i} cx={p.x} cy={p.y} r="52" className="wheel-petal-neon" />;
        })}
        <polygon points="300,145 434,377 166,377" className="wheel-sacred-violet" />
        <polygon points="300,455 166,223 434,223" className="wheel-sacred-magenta" />
        {grahas.map((graha, i) => {
          const p = point(158, i * 40 - 90);
          return (
            <text
              key={graha}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="central"
              className="wheel-graha-neon"
              lang="hi"
            >
              {graha}
            </text>
          );
        })}
      </g>

      <circle cx="300" cy="300" r="88" fill={`url(#${haloId})`} />
      <circle cx="300" cy="300" r="54" className="wheel-center-obsidian" />
      <circle cx="300" cy="300" r="46" className="wheel-ring-pink" />
      <circle cx="300" cy="300" r="39" className="wheel-ring-violet" />
    </svg>
  );
}

export function VedicWheel() {
  const [paused, setPaused] = useState(false);
  const [spinDir, setSpinDir] = useState<1 | -1>(1);
  const pivotRef = useRef<HTMLDivElement>(null);
  const frontRotorRef = useRef<SVGGElement>(null);
  const backRotorRef = useRef<SVGGElement>(null);

  const motionRef = useRef({
    spinZ: 0,
    spinDir: 1 as 1 | -1,
    spinSpeed: BASE_SPIN_SPEED,
    targetTiltX: DEFAULT_TILT_X,
    targetTiltY: DEFAULT_TILT_Y,
    currentTiltX: DEFAULT_TILT_X,
    currentTiltY: DEFAULT_TILT_Y,
    velX: 0,
    velY: 0,
    paused: false,
    reduced: false,
  });

  const dragRef = useRef<{
    id: number;
    mode: "spin" | "tilt";
    lastX: number;
    lastY: number;
    lastAngle: number;
    lastTime: number;
    smoothSpinVel: number;
  } | null>(null);

  const applyTransforms = () => {
    const s = motionRef.current;
    if (pivotRef.current) {
      pivotRef.current.style.transform = `rotateX(${s.currentTiltX.toFixed(2)}deg) rotateY(${s.currentTiltY.toFixed(2)}deg)`;
    }
    const rot = `rotate(${s.spinZ.toFixed(2)} 300 300)`;
    frontRotorRef.current?.setAttribute("transform", rot);
    backRotorRef.current?.setAttribute("transform", rot);
  };

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      motionRef.current.reduced = preference.matches;
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    applyTransforms();

    let frame = 0;
    let previous = 0;
    const animate = (time: number) => {
      const s = motionRef.current;
      const elapsed = previous ? Math.min(time - previous, 50) / 1000 : 0;
      previous = time;

      const isSpinDragging = dragRef.current?.mode === "spin";
      const isTiltDragging = dragRef.current?.mode === "tilt";

      // Smooth continuous clockwise or anticlockwise zodiac ring rotation (with flick coast-down).
      if (!s.paused && !s.reduced && !isSpinDragging) {
        s.spinZ = (s.spinZ + s.spinSpeed * elapsed) % 360;
        const cruiseSpeed = s.spinDir * BASE_SPIN_SPEED;
        s.spinSpeed += (cruiseSpeed - s.spinSpeed) * (1 - Math.exp(-1.8 * elapsed));
      }

      // Gentle damped inertia after tilt drag ends (never shakes).
      if (!isTiltDragging && (Math.abs(s.velX) > 0.08 || Math.abs(s.velY) > 0.08)) {
        s.targetTiltX += s.velX * elapsed;
        s.targetTiltY += s.velY * elapsed;
        const decay = Math.pow(0.06, elapsed);
        s.velX *= decay;
        s.velY *= decay;
      }

      // Silky critically-damped smoothing towards target tilt angles.
      const follow = 1 - Math.exp(-16 * Math.max(elapsed, 0.001));
      s.currentTiltX += (s.targetTiltX - s.currentTiltX) * follow;
      s.currentTiltY += (s.targetTiltY - s.currentTiltY) * follow;

      applyTransforms();
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  const getPointerInfo = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const cx = event.clientX - rect.left - rect.width / 2;
    const cy = event.clientY - rect.top - rect.height / 2;
    const halfWidth = Math.max(rect.width / 2, 1);
    return {
      x: event.clientX,
      y: event.clientY,
      angle: (Math.atan2(cy, cx) * 180) / Math.PI,
      radiusNorm: Math.hypot(cx, cy) / halfWidth,
    };
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.pointerType === "mouse" && event.button !== 0) || dragRef.current) return;
    const info = getPointerInfo(event);
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset["dragging"] = "true";

    // Lock gesture mode at pointerdown: entire zodiac ring & rim spin circularly; inner body tilts 3D.
    const mode: "spin" | "tilt" = isSpinRingPoint(info.radiusNorm) ? "spin" : "tilt";
    event.currentTarget.dataset["dragMode"] = mode;

    dragRef.current = {
      id: event.pointerId,
      mode,
      lastX: info.x,
      lastY: info.y,
      lastAngle: info.angle,
      lastTime: event.timeStamp,
      smoothSpinVel: 0,
    };
    if (mode === "tilt") {
      motionRef.current.velX = 0;
      motionRef.current.velY = 0;
    }
  };

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const active = dragRef.current;
    if (!active) {
      if (event.pointerType === "mouse") {
        const hover = getPointerInfo(event);
        event.currentTarget.dataset["hoverZone"] = isSpinRingPoint(hover.radiusNorm)
          ? "spin"
          : "tilt";
      }
      return;
    }
    if (active.id !== event.pointerId) return;
    const info = getPointerInfo(event);
    const dt = Math.max((event.timeStamp - active.lastTime) / 1000, 0.016);
    const s = motionRef.current;
    let nextSmoothSpinVel = active.smoothSpinVel;

    if (active.mode === "spin") {
      // Pure circular spin — clockwise (+step) or anticlockwise (-step) following mouse/touch angle.
      const step = Math.max(-30, Math.min(30, angularDelta(active.lastAngle, info.angle)));
      s.spinZ = (s.spinZ + step) % 360;
      const instantVel = clampSpinSpeed(step / dt);
      nextSmoothSpinVel = active.smoothSpinVel * 0.55 + instantVel * 0.45;
      if (Math.abs(step) >= 0.4) {
        const nextDir: 1 | -1 = step >= 0 ? 1 : -1;
        if (s.spinDir !== nextDir) {
          s.spinDir = nextDir;
          setSpinDir(nextDir);
        }
      }
    } else {
      // Natural, non-inverted 3D globe tilt:
      // - Slide right (dx > 0) -> rotateY increases positively (front turns right)
      // - Slide up (dy < 0)    -> rotateX increases positively (top tilts away)
      const dx = info.x - active.lastX;
      const dy = info.y - active.lastY;
      const sensitivity = 0.44;
      s.targetTiltY += dx * sensitivity;
      s.targetTiltX -= dy * sensitivity;
      s.velY = Math.max(-140, Math.min(140, (dx * sensitivity) / dt));
      s.velX = Math.max(-140, Math.min(140, (-dy * sensitivity) / dt));
    }

    dragRef.current = {
      ...active,
      lastX: info.x,
      lastY: info.y,
      lastAngle: info.angle,
      lastTime: event.timeStamp,
      smoothSpinVel: nextSmoothSpinVel,
    };
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const active = dragRef.current;
    if (!active || active.id !== event.pointerId) return;
    const s = motionRef.current;
    if (active.mode === "spin") {
      if (Math.abs(active.smoothSpinVel) > 8) {
        s.spinSpeed = clampSpinSpeed(active.smoothSpinVel);
        const dir: 1 | -1 = active.smoothSpinVel >= 0 ? 1 : -1;
        s.spinDir = dir;
        setSpinDir(dir);
      } else {
        s.spinSpeed = s.spinDir * BASE_SPIN_SPEED;
      }
    }
    dragRef.current = null;
    event.currentTarget.dataset["dragging"] = "false";
    delete event.currentTarget.dataset["dragMode"];
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const leaveStage = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) {
      delete event.currentTarget.dataset["hoverZone"];
    }
  };

  const triggerSpinDirection = (dir: 1 | -1) => {
    const s = motionRef.current;
    s.spinDir = dir;
    s.spinSpeed = dir * FLICK_BOOST_SPEED;
    s.paused = false;
    setSpinDir(dir);
    setPaused(false);
  };

  const resetView = () => {
    const s = motionRef.current;
    s.targetTiltX = DEFAULT_TILT_X;
    s.targetTiltY = DEFAULT_TILT_Y;
    s.velX = 0;
    s.velY = 0;
  };

  return (
    <div className="vedic-wheel-scene" data-paused={paused}>
      <div
        className="wheel-3d-stage"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={leaveStage}
        onLostPointerCapture={endDrag}
        role="img"
        aria-labelledby="vedic-wheel-title vedic-wheel-desc"
      >
        <div className="wheel-medallion-pivot" ref={pivotRef}>
          {/* Ambient neon violet/magenta halo behind the solid disc */}
          <div className="wheel-back-glow" aria-hidden="true" />

          {/* Stacked solid 3D depth rings giving crisp metallic edge thickness */}
          {DEPTH_LAYERS.map(({ z, isBevel, isMidNeon, idx }) => (
            <div
              key={idx}
              className={`wheel-depth-slice ${isBevel ? "is-bevel" : ""} ${isMidNeon ? "is-mid-neon" : ""}`}
              style={{ transform: `translateZ(${z}px)` }}
              aria-hidden="true"
            />
          ))}

          {/* FRONT FACE — authentic Rashi Chakra with upright central Om */}
          <div className="wheel-face wheel-face-front">
            <RashiChakraArt side="front" rotorRef={frontRotorRef} />
            <div className="wheel-core-float" aria-hidden="true">
              <span lang="hi">ॐ</span>
            </div>
          </div>

          {/* BACK FACE — identical Rashi Chakra artwork facing outward (no mirroring/inversion) */}
          <div className="wheel-face wheel-face-back" aria-hidden="true">
            <RashiChakraArt side="back" rotorRef={backRotorRef} />
            <div className="wheel-core-float" aria-hidden="true">
              <span lang="hi">ॐ</span>
            </div>
          </div>
        </div>
      </div>

      <div className="wheel-caption">
        <span>
          राशि चक्र <span aria-hidden="true">·</span> INNER: TILT · RING: SPIN
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="wheel-motion"
          aria-label="Spin zodiac wheel anticlockwise"
          aria-pressed={!paused && spinDir === -1}
          title="Spin anticlockwise"
          onClick={() => triggerSpinDirection(-1)}
        >
          <RotateCcw />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="wheel-motion"
          aria-label={paused ? "Play zodiac wheel rotation" : "Pause zodiac wheel rotation"}
          aria-pressed={paused}
          title={paused ? "Play rotation" : "Pause rotation"}
          onClick={() => {
            motionRef.current.paused = !paused;
            setPaused(!paused);
          }}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="wheel-motion"
          aria-label="Spin zodiac wheel clockwise"
          aria-pressed={!paused && spinDir === 1}
          title="Spin clockwise"
          onClick={() => triggerSpinDirection(1)}
        >
          <RotateCw />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="wheel-motion wheel-reset-btn"
          aria-label="Reset 3D tilt angle"
          title="Reset 3D view"
          onClick={resetView}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}
