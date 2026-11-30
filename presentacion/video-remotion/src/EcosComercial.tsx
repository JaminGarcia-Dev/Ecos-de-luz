import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { theme } from "./theme";
import { SCENE, SCENE_START, TOTAL_FRAMES, TRANSITION_FRAMES } from "./tokens";
import { SCRIPT_CUES } from "./script";
import {
  BgMesh,
  Entrance,
  GlobalChrome,
  GradeAndGrain,
  KenBurns,
  KineticCaptionBar,
  LiveClip,
  useGsapTimelineValue
} from "./components/MotionPrimitives";

/* ---------- ESCENA 1: CORTOMETRAJE INICIAL CON MÚLTIPLES ÁNGULOS REALES EN 3D ---------- */
const EscenaPrologo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ángulos del cortometraje: 0..66 video real 3D (`clip-01-corto.mp4`), 66..126 hilo de luz, 126..292 Luna Roja / Hikari
  const camIndex = frame < 66 ? 0 : frame < 126 ? 1 : 2;
  const flashOpacity =
    (frame >= 62 && frame <= 72) || (frame >= 122 && frame <= 132)
      ? interpolate(frame >= 122 ? frame - 122 : frame - 62, [0, 4, 10], [0, 0.55, 0], {
          easing: theme.ease.out,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp"
        })
      : 0;

  const camMeta = [
    {
      tag: "CÁMARA 01 · PLANO EN MOVIMIENTO · PROCESIÓN EN EL FARO",
      title: "La Noche de la Ofrenda",
      sub: "Tasogare y Akari ascienden la escalinata sur bajo los farolillos de luz."
    },
    {
      tag: "CÁMARA 02 · CONTRAPICADO · EXTRACCIÓN DEL HILO",
      title: "El Filo Quebrado",
      sub: "El guardián corta el vínculo de luz hacia el corazón de la pagoda."
    },
    {
      tag: "CÁMARA 03 · GRAN ANGULAR · BAJO LA LUNA ROJA",
      title: "El Despertar de Hikari",
      sub: "Cuatro fragmentos se dispersan y de los últimos destellos nace Hikari."
    }
  ][camIndex];

  const cardReveal = useGsapTimelineValue(
    frame,
    fps,
    camIndex === 0 ? 4 : camIndex === 1 ? 68 : 128,
    0.55,
    "power3.out"
  );

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ padding: "84px 56px 124px 56px" }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 26,
            overflow: "hidden",
            border: `1px solid ${theme.colors.border}`,
            boxShadow: "0 36px 85px rgba(0,0,0,0.72)",
            position: "relative"
          }}
        >
          {camIndex === 0 ? (
            <LiveClip src="clips/clip-01-corto.mp4" loopFrames={88} zoomFrom={1.0} zoomTo={1.06} />
          ) : camIndex === 1 ? (
            <KenBurns src="capturas/03-prologo-fractura.png" startFrame={66} durationFrames={60} fromScale={1.08} toScale={1.0} fromX={-14} toX={8} />
          ) : (
            <KenBurns src="capturas/04-prologo-luna-roja.png" startFrame={126} durationFrames={166} fromScale={1.0} toScale={1.1} fromX={12} toX={-18} />
          )}

          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg, rgba(7, 11, 22, 0.88) 0%, rgba(7, 11, 22, 0.36) 48%, transparent 100%)"
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 52,
              bottom: 44,
              maxWidth: 700,
              opacity: cardReveal,
              transform: `translateY(${interpolate(cardReveal, [0, 1], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 14px",
                borderRadius: 8,
                background: "rgba(224, 88, 75, 0.24)",
                border: `1px solid ${theme.colors.crimson}`,
                fontFamily: theme.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: "#FFB3AB",
                marginBottom: 14
              }}
            >
              {camMeta.tag}
            </div>
            <h2
              style={{
                fontFamily: theme.fonts.display,
                fontSize: 58,
                fontWeight: 800,
                color: theme.colors.text,
                lineHeight: 1.06,
                margin: "0 0 10px 0"
              }}
            >
              {camMeta.title}
            </h2>
            <p style={{ fontFamily: theme.fonts.body, fontSize: 22, color: theme.colors.textDim, lineHeight: 1.45, margin: 0 }}>
              {camMeta.sub}
            </p>
          </div>

          <div style={{ position: "absolute", top: 26, right: 28, display: "flex", gap: 10 }}>
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: idx === camIndex ? theme.colors.primary : "rgba(7, 11, 22, 0.78)",
                  color: idx === camIndex ? "#070B16" : theme.colors.textDim,
                  fontFamily: theme.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  border: `1px solid ${theme.colors.border}`
                }}
              >
                ANG 0{idx + 1}
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>

      {flashOpacity > 0 && (
        <AbsoluteFill style={{ background: theme.colors.primary, opacity: flashOpacity, mixBlendMode: "screen", pointerEvents: "none" }} />
      )}

      <KineticCaptionBar cues={SCRIPT_CUES.prologo} />
    </AbsoluteFill>
  );
};

/* ---------- ESCENA 2: MUNDO ABIERTO Y MOVILIDAD EN VIVO (3 CLIPS 3D REALES EN PARALELO Y CORTE) ---------- */
const EscenaExploracion: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ padding: "90px 56px 128px 56px" }}>
      <Entrance delay={0}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 22 }}>
          <h2 style={{ fontFamily: theme.fonts.display, fontSize: 50, fontWeight: 800, color: theme.colors.text, margin: 0 }}>
            Exploración y Movilidad en el Valle
          </h2>
          <span
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 15,
              color: theme.colors.accent,
              background: "rgba(95, 242, 224, 0.12)",
              border: `1px solid ${theme.colors.accent}`,
              padding: "8px 18px",
              borderRadius: 999
            }}
          >
            5 Regiones · Cámara Dinámica 3D
          </span>
        </div>
      </Entrance>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, flex: 1, minHeight: 0 }}>
        {[
          {
            clip: "clips/clip-02-faro.mp4",
            loopFrames: 73,
            title: "Carrera y Guía",
            keys: "WASD + Shift · F (Lumi)",
            desc: "Carrera a 6.8 m/s con subpasos de colisión de 0.12 m, brújula, minimapa y guía de Lumi."
          },
          {
            clip: "clips/clip-03-sakura.mp4",
            loopFrames: 73,
            title: "Planeo con Alas de Luz",
            keys: "Espacio / A (Mantener)",
            desc: "Despliega alas en el aire, aprovecha corrientes cálidas y planea sobre santuarios."
          },
          {
            clip: "clips/clip-04-marea.mp4",
            loopFrames: 68,
            title: "Nado Veloz y Escalada",
            keys: "Shift en agua · C (Bucear)",
            desc: "Cruza Lagos de Marea a 6.8 m/s consumiendo luz y trepa paredes de roca natural."
          }
        ].map((card, idx) => {
          const breathe = Math.sin((frame + idx * 18) / 24) * 3;
          const activeCard = frame < 105 ? 0 : frame < 176 ? 1 : 2;
          const isFocus = idx === activeCard;
          return (
            <Entrance
              key={idx}
              delay={5 + idx * 6}
              style={{
                display: "flex",
                flexDirection: "column",
                background: theme.colors.surface,
                border: `1.5px solid ${isFocus ? theme.colors.primary : theme.colors.border}`,
                borderRadius: 22,
                overflow: "hidden",
                boxShadow: isFocus ? `0 28px 72px rgba(243, 197, 107, 0.18)` : "0 24px 60px rgba(0, 0, 0, 0.56)",
                transform: `translateY(${breathe}px) scale(${isFocus ? 1.015 : 0.99})`,
                opacity: isFocus ? 1 : 0.86
              }}
            >
              <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
                <LiveClip src={card.clip} loopFrames={card.loopFrames} zoomFrom={1.0} zoomTo={1.05} />
                <div
                  style={{
                    position: "absolute",
                    top: 14,
                    left: 14,
                    background: "rgba(7, 11, 22, 0.88)",
                    border: `1px solid ${theme.colors.primary}`,
                    borderRadius: 8,
                    padding: "6px 12px",
                    fontFamily: theme.fonts.mono,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: theme.colors.primary
                  }}
                >
                  {card.keys}
                </div>
              </div>
              <div style={{ padding: "18px 22px" }}>
                <div style={{ fontFamily: theme.fonts.display, fontSize: 27, fontWeight: 700, color: theme.colors.text, marginBottom: 6 }}>
                  {card.title}
                </div>
                <div style={{ fontFamily: theme.fonts.body, fontSize: 16.5, color: theme.colors.textDim, lineHeight: 1.45 }}>
                  {card.desc}
                </div>
              </div>
            </Entrance>
          );
        })}
      </div>

      <KineticCaptionBar cues={SCRIPT_CUES.exploracion} />
    </AbsoluteFill>
  );
};

/* ---------- ESCENA 3: PUNTAJE (MOTAS), ZURRÓN Y TRANSACCIÓN EN EL ALTAR ---------- */
const EscenaTransacciones: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const txProgress = useGsapTimelineValue(frame, fps, 205, 0.85, "power2.inOut");
  const motasVal = Math.round(interpolate(txProgress, [0, 1], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const vidaMaxVal = Math.round(interpolate(txProgress, [0, 1], [100, 115], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const mostrarDespues = frame >= 216;

  return (
    <AbsoluteFill style={{ padding: "90px 56px 128px 56px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.26fr 0.94fr", gap: 28, height: "100%" }}>
        <Entrance
          delay={4}
          style={{
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: 24,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 28px 68px rgba(0, 0, 0, 0.6)"
          }}
        >
          <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
            <KenBurns
              src={mostrarDespues ? "capturas/09-altar-despues.png" : "capturas/08-altar-antes.png"}
              fromScale={1.0}
              toScale={1.02}
              fromX={0}
              toX={0}
              objectFit="contain"
            />
            <div
              style={{
                position: "absolute",
                top: 18,
                left: 18,
                padding: "8px 16px",
                borderRadius: 999,
                background: mostrarDespues ? theme.colors.primary : "rgba(7, 11, 22, 0.88)",
                color: mostrarDespues ? "#070B16" : theme.colors.primary,
                border: `1px solid ${theme.colors.primary}`,
                fontFamily: theme.fonts.mono,
                fontSize: 14,
                fontWeight: 700
              }}
            >
              {mostrarDespues ? "DESPUÉS DE COMPRAR · CASO B08 VERIFICADO" : "ANTES DE COMPRAR · SALDO DE 40 MOTAS"}
            </div>
          </div>

          <div style={{ padding: "18px 26px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 18, background: "rgba(7,11,22,0.9)", borderTop: `1px solid ${theme.colors.border}` }}>
            <div>
              <div style={{ fontSize: 14, color: theme.colors.textDim, fontFamily: theme.fonts.body }}>Puntaje disponible</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: theme.colors.primary, fontFamily: theme.fonts.mono, fontVariantNumeric: "tabular-nums" }}>
                {motasVal} motas
              </div>
            </div>
            <div>
              <div style={{ fontSize: 14, color: theme.colors.textDim, fontFamily: theme.fonts.body }}>Transacción en Altar</div>
              <div style={{ fontSize: 23, fontWeight: 700, color: theme.colors.text, fontFamily: theme.fonts.display, marginTop: 4 }}>
                Corazón de Luz · Nv. {mostrarDespues ? "1 / 3" : "0 / 3"}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 14, color: theme.colors.textDim, fontFamily: theme.fonts.body }}>Vida máxima de Hikari</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: theme.colors.accent, fontFamily: theme.fonts.mono, fontVariantNumeric: "tabular-nums" }}>
                {vidaMaxVal} HP
              </div>
            </div>
          </div>
        </Entrance>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Entrance delay={10} style={{ flex: 1, background: theme.colors.surface, border: `1px solid ${theme.colors.border}`, borderRadius: 22, overflow: "hidden", position: "relative" }}>
            <KenBurns src="capturas/10-zurron-mantos.png" fromScale={1.0} toScale={1.02} fromX={0} toX={0} objectFit="contain" />
          </Entrance>

          <Entrance delay={18} style={{ background: theme.colors.surface, border: `1px solid ${theme.colors.border}`, borderRadius: 22, padding: "18px 24px" }}>
            <div style={{ fontFamily: theme.fonts.display, fontSize: 25, fontWeight: 700, color: theme.colors.primary, marginBottom: 8 }}>
              Puntaje, Cocina y 6 Mantos
            </div>
            <div style={{ fontFamily: theme.fonts.body, fontSize: 16, color: theme.colors.text, lineHeight: 1.55 }}>
              <strong>Motas gastables:</strong> Chispa (+5), Eco (+25) y Sombras.
              <br /><strong>Cocina:</strong> 2 Flores + 1 Hierba → Té de Sakura (+45 vida).
              <br /><strong>Onigiri (+30 HP / +25 Luz):</strong> protegido ante vida y luz llenas (OBS02).
              <br /><strong>6 Mantos:</strong> Aspecto visual y Efecto pasivo independientes.
            </div>
          </Entrance>
        </div>
      </div>

      <KineticCaptionBar cues={SCRIPT_CUES.transacciones} />
    </AbsoluteFill>
  );
};

/* ---------- ESCENA 4: COMBATE EN VIVO, 3 LLAMAS Y EL OCASO ---------- */
const EscenaCombate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepIndex = frame < 156 ? 0 : frame < 208 ? 1 : frame < 248 ? 2 : 3;
  const llamasActivas = [3, 2, 1, 0][stepIndex];

  return (
    <AbsoluteFill style={{ padding: "90px 56px 128px 56px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.18fr 1fr", gap: 28, height: "100%" }}>
        <Entrance delay={4} style={{ borderRadius: 24, overflow: "hidden", border: `1px solid ${theme.colors.border}`, position: "relative", boxShadow: "0 28px 72px rgba(0, 0, 0, 0.62)", background: "#050811" }}>
          <LiveClip src="clips/clip-05-combate.mp4" loopFrames={73} zoomFrom={1.0} zoomTo={1.02} objectFit="contain" />
          <div style={{ position: "absolute", left: 22, right: 22, bottom: 22, background: "rgba(7, 11, 22, 0.88)", border: `1px solid ${theme.colors.border}`, borderRadius: 16, padding: "16px 22px" }}>
            <div style={{ fontFamily: theme.fonts.display, fontSize: 27, fontWeight: 700, color: theme.colors.text, marginBottom: 6 }}>
              Combate Real · Armas y Escuelas de Magia
            </div>
            <div style={{ fontFamily: theme.fonts.body, fontSize: 16, color: theme.colors.textDim, lineHeight: 1.45 }}>
              Una ranura ofensiva (Katanas, Naginata, Odachi, Arco de Luz o Magia Elemental). Combina combo, parada (<strong style={{ color: theme.colors.text }}>R</strong>), esquiva (<strong style={{ color: theme.colors.text }}>V</strong>) y Pulso de Luz (<strong style={{ color: theme.colors.text }}>Q</strong>).
            </div>
          </div>
        </Entrance>

        <Entrance delay={10} style={{ background: theme.colors.surface, border: `1px solid ${theme.colors.border}`, borderRadius: 24, padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
          <div>
            <h3 style={{ fontFamily: theme.fonts.display, fontSize: 38, fontWeight: 800, color: theme.colors.text, margin: "0 0 10px 0" }}>
              Vida, 3 Llamas y El Ocaso
            </h3>
            <p style={{ fontFamily: theme.fonts.body, fontSize: 17, color: theme.colors.textDim, lineHeight: 1.5, margin: 0 }}>
              Cada caída consume una llama y reapareces con vida y luz llenas, <strong style={{ color: theme.colors.text }}>conservando todas tus motas</strong> hasta agotarlas (Casos B15–B20).
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "rgba(255, 255, 255, 0.03)", border: `1px solid ${theme.colors.border}`, borderRadius: 14, padding: "12px 16px" }}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 12.5, color: theme.colors.accent, fontWeight: 700, marginBottom: 4 }}>ESCALA DE RESISTENCIA</div>
              <div style={{ fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.text, lineHeight: 1.45 }}>
                Base <strong>100 HP</strong> · Hasta <strong>145 HP</strong> al mejorar Corazón de Luz en el Altar.
              </div>
            </div>
            <div style={{ background: "rgba(224, 88, 75, 0.08)", border: "1px solid rgba(224, 88, 75, 0.34)", borderRadius: 14, padding: "12px 16px" }}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 12.5, color: theme.colors.crimson, fontWeight: 700, marginBottom: 4 }}>CAÍDA SIN LLAMAS</div>
              <div style={{ fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.text, lineHeight: 1.45 }}>
                Secuencia <strong>3 → 2 → 1 → 0</strong>; la siguiente derrota detona <strong>El Ocaso</strong>.
              </div>
            </div>
          </div>

          <div
            style={{
              background: "rgba(7, 11, 22, 0.88)",
              border: `1px solid ${llamasActivas === 0 ? theme.colors.crimson : theme.colors.border}`,
              borderRadius: 18,
              padding: "20px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <div style={{ display: "flex", gap: 16 }}>
              {[0, 1, 2].map((idx) => {
                const encendida = idx < llamasActivas;
                const s = spring({ frame: frame - idx * 5, fps, config: theme.spring.bouncy });
                return (
                  <div
                    key={idx}
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      background: encendida ? "rgba(243, 197, 107, 0.16)" : "rgba(255,255,255,0.05)",
                      border: `2px solid ${encendida ? theme.colors.primary : "rgba(255,255,255,0.16)"}`,
                      transform: `scale(${0.86 + 0.14 * s})`
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <path
                        d="M12 2C13.5 6 18 8.5 18 13.5C18 17.5 15.2 21 12 21C8.8 21 6 17.5 6 13.5C6 10.5 8 8.5 9.5 6.5C9.5 8.5 11 9.5 12 2Z"
                        fill={encendida ? theme.colors.primary : "rgba(184,194,216,0.24)"}
                      />
                    </svg>
                  </div>
                );
              })}
            </div>

            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 21, fontWeight: 800, color: llamasActivas === 0 ? theme.colors.crimson : theme.colors.primary }}>
                {llamasActivas > 0 ? `${llamasActivas} / 3 LLAMAS` : "0 LLAMAS → EL OCASO"}
              </div>
              <div style={{ fontFamily: theme.fonts.body, fontSize: 14.5, color: theme.colors.textDim, marginTop: 4 }}>
                {llamasActivas > 0 ? "Reapareces en tu Punto de Luz con tus motas." : "Motas en la marca de caída + 3 llamas nuevas."}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.text }}>
            <div style={{ background: "rgba(95, 242, 224, 0.08)", border: "1px solid rgba(95, 242, 224, 0.3)", borderRadius: 14, padding: "12px 16px" }}>
              <strong>Puntos de Luz:</strong> Mantén <strong>E / Y</strong> en linternas para fijar reaparición y avivar llamas.
            </div>
            <div style={{ background: "rgba(243, 197, 107, 0.08)", border: `1px solid ${theme.colors.border}`, borderRadius: 14, padding: "12px 16px" }}>
              <strong>Gólems Guardianes:</strong> La derrota reinicia el duelo <strong>sin perder llamas</strong> (Caso B19).
            </div>
          </div>
        </Entrance>
      </div>

      <KineticCaptionBar cues={SCRIPT_CUES.combate} />
    </AbsoluteFill>
  );
};

/* ---------- ESCENA 5: CIERRE COMERCIAL ---------- */
const EscenaCierre: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rays = 12;

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 0.34 }}>
        <KenBurns src="capturas/01-portada.png" fromScale={1.08} toScale={1.0} fromX={0} toX={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(7, 11, 22, 0.62) 0%, rgba(7, 11, 22, 0.94) 86%)" }} />

      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingBottom: 64 }}>
        <Entrance delay={2} exitStart={162}>
          <div style={{ position: "relative", width: 120, height: 120, marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {Array.from({ length: rays }).map((_, i) => {
              const p = spring({ frame: frame - 2 - i * 1.1, fps, config: theme.spring.snappy });
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 4,
                    height: 52 * p,
                    background: theme.colors.primary,
                    borderRadius: 99,
                    transformOrigin: "50% 0%",
                    transform: `translateX(-50%) rotate(${(360 / rays) * i}deg) translateY(14px)`,
                    opacity: 0.78
                  }}
                />
              );
            })}
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: theme.colors.bgAlt, border: `2px solid ${theme.colors.primary}`, boxShadow: `0 0 40px ${theme.colors.glow}`, display: "grid", placeItems: "center" }}>
              <div style={{ width: 18, height: 18, borderRadius: "50%", background: theme.colors.accent }} />
            </div>
          </div>
        </Entrance>

        <Entrance delay={6} exitStart={162} style={{ textAlign: "center" }}>
          <h1 style={{ fontFamily: theme.fonts.display, fontSize: 84, fontWeight: 800, color: theme.colors.text, letterSpacing: "0.08em", margin: "0 0 10px 0", textShadow: `0 0 46px ${theme.colors.glow}` }}>
            ECOS DE LUZ
          </h1>
          <div style={{ fontFamily: theme.fonts.body, fontSize: 25, color: theme.colors.primary, fontWeight: 600, marginBottom: 28 }}>
            Prólogo · 7 Capítulos · Epílogo Jugable · Versión Beta Verificada
          </div>
        </Entrance>

        <div style={{ display: "flex", gap: 18 }}>
          {[
            ["72 / 72", "Módulos JS verificados"],
            ["22 / 22", "Casos Beta (BETA01/OBS02 listos)"],
            ["14 / 14", "Arenas y colisiones"],
            ["60 pts", "Portafolio de Evidencias"]
          ].map(([num, label], i) => (
            <Entrance
              key={i}
              delay={12 + i * 4}
              exitStart={162}
              style={{
                background: "rgba(15, 23, 42, 0.9)",
                border: `1px solid ${theme.colors.border}`,
                borderRadius: 16,
                padding: "14px 24px",
                textAlign: "center"
              }}
            >
              <div style={{ fontFamily: theme.fonts.mono, fontSize: 25, fontWeight: 800, color: i === 1 ? theme.colors.accent : theme.colors.primary, fontVariantNumeric: "tabular-nums" }}>
                {num}
              </div>
              <div style={{ fontFamily: theme.fonts.body, fontSize: 14, color: theme.colors.textDim, marginTop: 4 }}>{label}</div>
            </Entrance>
          ))}
        </div>
      </AbsoluteFill>

      <KineticCaptionBar cues={SCRIPT_CUES.cierre} />
    </AbsoluteFill>
  );
};

/* ---------- COMPOSICIÓN PRINCIPAL CON TRANSITIONSERIES ---------- */
export const EcosComercial: React.FC<{ conVoiceover?: boolean }> = ({ conVoiceover = true }) => {
  const frame = useCurrentFrame();
  const crimsonWeight = frame < SCENE.prologo ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <BgMesh crimsonWeight={crimsonWeight} />

      <Audio src={staticFile("audio/ambiente-koto.wav")} volume={conVoiceover ? 0.16 : 0.48} />
      {conVoiceover && <Audio src={staticFile("audio/voiceover.mp3")} volume={1.0} />}
      {[
        SCENE_START.prologo + 2,
        SCENE_START.exploracion - 2,
        SCENE_START.transacciones - 2,
        SCENE_START.combate - 2,
        SCENE_START.cierre - 2
      ].map((f, idx) => (
        <Sequence key={idx} from={Math.max(0, f)} durationInFrames={45}>
          <Audio src={staticFile("sfx/whoosh.wav")} volume={conVoiceover ? 0.32 : 0.55} />
        </Sequence>
      ))}
      <Sequence from={SCENE_START.transacciones + 205} durationInFrames={60}>
        <Audio src={staticFile("sfx/chime.wav")} volume={conVoiceover ? 0.5 : 0.7} />
      </Sequence>

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE.prologo}>
          <EscenaPrologo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE.exploracion}>
          <EscenaExploracion />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE.transacciones}>
          <EscenaTransacciones />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE.combate}>
          <EscenaCombate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE.cierre}>
          <EscenaCierre />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <GradeAndGrain />
      <GlobalChrome
        totalFrames={TOTAL_FRAMES}
        labels={[
          { start: SCENE_START.prologo, title: "01 · Cortometraje: La Fractura" },
          { start: SCENE_START.exploracion, title: "02 · Exploración y Movilidad 3D" },
          { start: SCENE_START.transacciones, title: "03 · Motas, Zurrón y Altar" },
          { start: SCENE_START.combate, title: "04 · Combate, 3 Llamas y El Ocaso" },
          { start: SCENE_START.cierre, title: "05 · Ecos de Luz · Beta Lista" }
        ]}
      />
    </AbsoluteFill>
  );
};
