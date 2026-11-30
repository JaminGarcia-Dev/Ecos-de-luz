import React, { useMemo } from "react";
import gsap from "gsap";
import {
  AbsoluteFill,
  Img,
  Loop,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { theme } from "../theme";
import { CaptionCue } from "../script";

/* Helper determinista de GSAP: evalúa una curva GSAP en [0..1] para cada frame exacto de Remotion */
export function useGsapTimelineValue(
  frame: number,
  fps: number,
  startFrame: number,
  durationSec: number,
  easeName = "power3.out"
) {
  return useMemo(() => {
    const t = Math.max(0, (frame - startFrame) / fps);
    const tl = gsap.timeline({ paused: true });
    const proxy = { v: 0 };
    tl.to(proxy, { v: 1, duration: durationSec, ease: easeName });
    tl.time(Math.min(durationSec, t));
    return proxy.v;
  }, [frame, fps, startFrame, durationSec, easeName]);
}

/* Fondo atmosférico con malla viva y motas independientes (DustField) */
const MOTES = Array.from({ length: 26 }, (_, i) => ({
  x0: (i * 73 + 19) % 100,
  y0: (i * 47 + 11) % 100,
  size: 3 + (i % 4) * 1.8,
  freqX: 0.015 + (i % 5) * 0.004,
  freqY: 0.012 + (i % 7) * 0.003,
  ampX: 16 + (i % 6) * 8,
  ampY: 14 + (i % 5) * 6,
  phase: i * 1.37,
  isCyan: i % 3 === 0
}));

export const BgMesh: React.FC<{ crimsonWeight?: number }> = ({ crimsonWeight = 0 }) => {
  const frame = useCurrentFrame();
  const d1 = Math.sin(frame / 52) * 55;
  const d2 = Math.cos(frame / 68) * 45;
  const orbColor = crimsonWeight > 0.5 ? theme.colors.crimson : theme.colors.primary;
  return (
    <AbsoluteFill style={{ background: theme.colors.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          width: 1280,
          height: 1280,
          borderRadius: "50%",
          top: -420,
          left: -260 + d1,
          filter: "blur(65px)",
          background: `radial-gradient(circle, ${orbColor}30, transparent 64%)`
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 980,
          height: 980,
          borderRadius: "50%",
          bottom: -360,
          right: -220 - d2,
          filter: "blur(75px)",
          background: `radial-gradient(circle, ${theme.colors.accent}24, transparent 66%)`
        }}
      />
      {MOTES.map((m, idx) => {
        const dx = Math.sin(frame * m.freqX + m.phase) * m.ampX;
        const dy = Math.cos(frame * m.freqY + m.phase * 0.7) * m.ampY - ((frame * 0.2) % 130);
        const alpha = 0.18 + 0.32 * (0.5 + 0.5 * Math.sin(frame * 0.05 + m.phase));
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${m.x0}%`,
              top: `${m.y0}%`,
              width: m.size,
              height: m.size,
              borderRadius: "50%",
              background: m.isCyan ? theme.colors.accent : theme.colors.primary,
              opacity: alpha,
              transform: `translate(${dx}px, ${dy}px)`,
              filter: "blur(1px)"
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* Ken Burns en contenedor con overflow:hidden (sin fuga de escala al body) */
export const KenBurns: React.FC<{
  src: string;
  fromScale?: number;
  toScale?: number;
  fromX?: number;
  toX?: number;
  startFrame?: number;
  durationFrames?: number;
  objectFit?: "cover" | "contain";
  style?: React.CSSProperties;
}> = ({
  src,
  fromScale = 1.0,
  toScale = 1.09,
  fromX = 0,
  toX = -20,
  startFrame = 0,
  durationFrames,
  objectFit = "cover",
  style
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const dur = durationFrames || durationInFrames;
  const local = Math.max(0, frame - startFrame);
  const scale = interpolate(local, [0, dur], [fromScale, toScale], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const panX = interpolate(local, [0, dur], [fromX, toX], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#050811", ...style }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit,
          transform: `scale(${scale}) translateX(${panX}px)`,
          filter: "saturate(1.06) contrast(1.04)"
        }}
      />
    </div>
  );
};

/* OffthreadVideo enmarcado con Loop opcional, zoom suave y sin cortes EOF */
export const LiveClip: React.FC<{
  src: string;
  loopFrames?: number;
  playbackRate?: number;
  zoomFrom?: number;
  zoomTo?: number;
  objectFit?: "cover" | "contain";
  style?: React.CSSProperties;
}> = ({ src, loopFrames, playbackRate = 1, zoomFrom = 1.0, zoomTo = 1.05, objectFit = "cover", style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const sc = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    easing: theme.ease.inOut,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const vid = (
    <OffthreadVideo
      muted
      src={staticFile(src)}
      playbackRate={playbackRate}
      style={{
        width: "100%",
        height: "100%",
        objectFit,
        transform: `scale(${sc})`
      }}
    />
  );
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#050811", ...style }}>
      {loopFrames ? <Loop durationInFrames={loopFrames}>{vid}</Loop> : vid}
    </div>
  );
};

/* Entrada GSAP + Spring + Salida rápida */
export const Entrance: React.FC<{
  delay?: number;
  exitStart?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ delay = 0, exitStart, children, style }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const gsapP = useGsapTimelineValue(frame, fps, delay, 0.55, "power3.out");
  const end = exitStart ?? durationInFrames - 12;
  const exitO = interpolate(frame, [end, end + 10], [1, 0], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const exitY = interpolate(frame, [end, end + 10], [0, -26], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const y = interpolate(gsapP, [0, 1], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sc = interpolate(gsapP, [0, 1], [0.95, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        opacity: gsapP * exitO,
        transform: `translateY(${y + exitY}px) scale(${sc})`,
        ...style
      }}
    >
      {children}
    </div>
  );
};

/* Subtítulos cinéticos palabra por palabra sincronizados al guion */
export const KineticCaptionBar: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const active = cues.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const exitO = interpolate(frame, [active.endFrame - 9, active.endFrame], [1, 0], {
    easing: theme.ease.in,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const words = active.text.split(" ");

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        right: 110,
        bottom: 42,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: exitO,
        zIndex: 40
      }}
    >
      <div
        style={{
          background: "linear-gradient(180deg, rgba(7, 11, 22, 0.86), rgba(15, 23, 42, 0.94))",
          border: `1px solid ${theme.colors.border}`,
          borderRadius: 16,
          padding: "14px 30px",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.65)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 10,
          maxWidth: 1420
        }}
      >
        {words.map((word, i) => {
          const p = spring({ frame: localFrame - i * 2, fps, config: theme.spring.snappy });
          const clean = word.toLowerCase().replace(/[.,:¡!¿?]/g, "");
          const isEmph = active.emphasis.some((e) => clean === e.toLowerCase().replace(/[.,:]/g, ""));
          const wy = interpolate(p, [0, 1], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: theme.fonts.body,
                fontSize: 29,
                fontWeight: isEmph ? 700 : 500,
                color: isEmph ? theme.colors.primary : theme.colors.text,
                opacity: p,
                transform: `translateY(${wy}px)`
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* Capa superior: Grade + Grain procedural + Vignette */
export const GradeAndGrain: React.FC = () => {
  const frame = useCurrentFrame();
  const noise = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 50 }}>
      <AbsoluteFill style={{ backgroundColor: theme.colors.primary, mixBlendMode: "soft-light", opacity: 0.12 }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,8,18,0.34) 0%, transparent 22%, transparent 74%, rgba(5,8,18,0.52) 100%)" }} />
      <AbsoluteFill
        style={{
          backgroundImage: noise,
          backgroundSize: "220px",
          backgroundPosition: `${(frame * 7) % 220}px ${(frame * 13) % 220}px`,
          opacity: 0.04,
          mixBlendMode: "overlay"
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(3, 6, 14, 0.38) 100%)" }} />
    </AbsoluteFill>
  );
};

/* Global Chrome persistente */
export const GlobalChrome: React.FC<{ totalFrames: number; labels: { start: number; title: string }[] }> = ({
  totalFrames,
  labels
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(100, (frame / totalFrames) * 100);
  let currentLabel = labels[0]?.title || "ECOS DE LUZ";
  for (const l of labels) {
    if (frame >= l.start) currentLabel = l.title;
  }
  const sec = Math.floor(frame / 30);
  const ff = frame % 30;
  const tc = `00:${String(sec).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
  const totSec = Math.floor(totalFrames / 30);
  const totFf = totalFrames % 30;
  const totalTc = `00:${String(totSec).padStart(2, "0")}:${String(totFf).padStart(2, "0")}`;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 60 }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: "rgba(255,255,255,0.08)" }}>
        <div style={{ width: `${progress}%`, height: "100%", background: theme.colors.primary }} />
      </div>

      <div style={{ position: "absolute", top: 24, left: 56, right: 56, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(7, 11, 22, 0.78)", border: `1px solid ${theme.colors.border}`, borderRadius: 999, padding: "8px 20px" }}>
          <svg width="20" height="20" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke={theme.colors.primary} strokeWidth="8" />
            <path d="M36 92H84M46 92V68H74V92M40 68L60 54L80 68M52 54V36H68V54" fill="none" stroke={theme.colors.primary} strokeWidth="7" />
            <circle cx="60" cy="24" r="7" fill={theme.colors.accent} />
          </svg>
          <span style={{ fontFamily: theme.fonts.display, fontSize: 17, fontWeight: 700, letterSpacing: "0.1em", color: theme.colors.primary }}>
            ECOS DE LUZ
          </span>
          <span style={{ color: theme.colors.textDim, fontSize: 15 }}>|</span>
          <span style={{ fontFamily: theme.fonts.body, fontSize: 16, fontWeight: 600, color: theme.colors.text }}>{currentLabel}</span>
        </div>

        <div style={{ background: "rgba(7, 11, 22, 0.74)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: 999, padding: "7px 16px", fontFamily: theme.fonts.mono, fontSize: 15, color: theme.colors.textDim, fontVariantNumeric: "tabular-nums" }}>
          {tc} / {totalTc}
        </div>
      </div>
    </AbsoluteFill>
  );
};
