// Reusable Instagram Reel Cover & Profile Grid Thumbnail (1080x1920).
// Composed so all critical typography and the hero visual (3D isometric model
// OR bespoke AI editorial illustration) sit inside the 1080x1350 (4:5) IG grid safe zone.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { CHANNEL_NAME } from "../channel";
import { EPISODES } from "../episodes";
import { MONO, SANS } from "../fonts";
import { compile, project } from "../iso/engine";
import { C, H, W } from "../theme";

export type ThumbnailProps = {
  episodeId: string;
};

export const Thumbnail: React.FC<ThumbnailProps> = ({ episodeId }) => {
  const ep = EPISODES.find((e) => e.id === episodeId)!;
  const spec = ep.thumbnail!;
  const drawables = spec.cam && spec.items ? compile(spec.items, spec.cam) : [];

  return (
    <AbsoluteFill style={{ backgroundColor: C.paper, fontFamily: SANS }}>
      {/* Soft architectural paper vignette */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 54%, ${C.paper} 52%, ${C.paperDeep} 100%)`,
        }}
      />

      {/* Optional bespoke AI editorial illustration hero */}
      {spec.heroImage && (
        <div
          style={{
            position: "absolute",
            left: 78,
            right: 78,
            top: 696,
            height: 744,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile(spec.heroImage)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
          />
        </div>
      )}

      {/* Optional Isometric 3D Hero SVG */}
      {drawables.length > 0 && (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {drawables.map((d) =>
            d.el.t === "path" ? (
              <path
                key={d.key}
                d={d.el.d}
                fill={d.el.fill}
                fillOpacity={d.el.fillOpacity}
                stroke={d.el.stroke}
                strokeWidth={d.el.sw}
                strokeDasharray={d.el.dash}
                strokeLinejoin="round"
                strokeLinecap={d.el.cap as "round"}
                opacity={d.el.opacity}
              />
            ) : (
              <circle
                key={d.key}
                cx={d.el.cx}
                cy={d.el.cy}
                r={d.el.r}
                fill={d.el.fill}
                stroke={d.el.stroke}
                strokeWidth={d.el.sw}
                opacity={d.el.opacity}
              />
            ),
          )}
        </svg>
      )}

      {/* Top & bottom paper fade so typography sits on crisp, calm ground */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(${C.paper} 0%, ${C.paper}FA 26%, ${C.paper}00 39%, ${C.paper}00 68%, ${C.paper}F0 78%, ${C.paper} 100%)`,
        }}
      />

      {/* Architectural frame border (inside 9:16 margins) */}
      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          top: 250,
          bottom: 250,
          border: `1.5px solid ${C.ink}1F`,
          pointerEvents: "none",
        }}
      />

      {/* TOP LOCKUP — inside IG 4:5 profile grid safe zone */}
      <div
        style={{
          position: "absolute",
          left: 78,
          right: 78,
          top: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: MONO,
            fontSize: 24,
            fontWeight: 500,
            letterSpacing: 4.5,
            color: C.inkSoft,
            textTransform: "uppercase",
            marginBottom: 24,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 2,
              backgroundColor: C.accent,
              display: "inline-block",
            }}
          />
          <span>
            {CHANNEL_NAME} · EP {String(ep.number).padStart(2, "0")}
          </span>
        </div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            lineHeight: 1.03,
            letterSpacing: -2.8,
            color: C.ink,
          }}
        >
          {spec.titleLines.map((line) => (
            <div key={line}>{line}</div>
          ))}
          <div style={{ color: C.accent }}>{spec.accentLine}</div>
        </div>

        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div style={{ width: 96, height: 5, backgroundColor: C.accent }} />
          <div
            style={{
              fontFamily: MONO,
              fontSize: 22,
              letterSpacing: 3.5,
              color: C.ink,
              opacity: 0.72,
              textTransform: "uppercase",
            }}
          >
            {spec.eyebrow}
          </div>
        </div>
      </div>

      {/* IN-WORLD ARCHITECTURAL CALLOUT BADGES */}
      {spec.cam &&
        (spec.callouts ?? []).map((c) => {
          const [px, py] = project(c.at, spec.cam!);
          const tone = c.tone ?? "ink";
          const bg = tone === "paper" ? C.massTop : tone === "accent" ? C.accent : C.ink;
          const fg = tone === "paper" ? C.ink : C.massTop;
          const border = tone === "paper" ? `1.5px solid ${C.ink}` : "none";
          const clampedX = Math.max(195, Math.min(W - 195, px));
          return (
            <div
              key={c.text}
              style={{
                position: "absolute",
                left: clampedX,
                top: py + (c.dy ?? 0),
                transform: "translate(-50%, -100%)",
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 600,
                letterSpacing: 2.2,
                color: fg,
                backgroundColor: bg,
                border,
                padding: "10px 18px",
                borderRadius: 4,
                whiteSpace: "nowrap",
                boxShadow: "0 8px 22px rgba(28,27,25,0.14)",
              }}
            >
              {c.text}
            </div>
          );
        })}

      {/* BOTTOM SPEC STRIP — inside IG 4:5 profile grid safe zone */}
      <div
        style={{
          position: "absolute",
          left: 78,
          right: 78,
          top: 1470,
          borderTop: `2px solid ${C.ink}24`,
          paddingTop: 22,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: MONO,
          fontSize: 22,
          letterSpacing: 3,
          color: C.inkSoft,
          textTransform: "uppercase",
        }}
      >
        <span>{spec.footerLeft}</span>
        <span style={{ color: C.ink, fontWeight: 600 }}>{spec.footerRight}</span>
      </div>
    </AbsoluteFill>
  );
};
