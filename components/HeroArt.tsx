"use client";

import { motion } from "framer-motion";

/* ─── Geometry ─────────────────────────────────── */
const C = { x: 250, y: 262 };

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

// Inner hex ring — r=118, angles 0°…300°
const innerAngles = [0, 60, 120, 180, 240, 300];
const innerMeta = [
  { label: "LLM Core",    sub: "GPT-4o"      },
  { label: "Agents",      sub: "Multi-agent"  },
  { label: "RAG",         sub: "Retrieval"    },
  { label: "Vector DB",   sub: "Embeddings"   },
  { label: "Pipelines",   sub: "Data flow"    },
  { label: "APIs",        sub: "Integration"  },
];
const inner = innerAngles.map((a, i) => ({
  ...polar(C.x, C.y, 118, a),
  ...innerMeta[i],
  angle: a,
}));

// Outer nodes — r=195, offset by 30°
const outerAngles = [30, 90, 150, 210, 270, 330];
const outer = outerAngles.map(a => polar(C.x, C.y, 195, a));

// Precise coords (verified):
// inner: (250,144) (352,203) (352,321) (250,380) (148,321) (148,203)
// outer: (348,93)  (445,262) (348,431) (153,431) (55,262)  (153,93)

/* ─── Label offset helper (push labels outside nodes) ─── */
function labelOffset(angle: number) {
  // Returns text-anchor + dx/dy based on polar angle
  if (angle === 0)   return { anchor: "middle", dx: 0,   dy: -28 };
  if (angle === 60)  return { anchor: "start",  dx: 26,  dy: -10 };
  if (angle === 120) return { anchor: "start",  dx: 26,  dy:  18 };
  if (angle === 180) return { anchor: "middle", dx: 0,   dy:  30 };
  if (angle === 240) return { anchor: "end",    dx: -26, dy:  18 };
  return               { anchor: "end",    dx: -26, dy: -10 };
}

/* ─── Pulse dot paths ─────────────────────────── */
const pulses = [
  { from: C,         to: inner[0], delay: 0,    dur: 2.2 },
  { from: C,         to: inner[2], delay: 0.8,  dur: 2.5 },
  { from: C,         to: inner[4], delay: 1.6,  dur: 2.0 },
  { from: inner[1],  to: inner[4], delay: 0.4,  dur: 3.0 },
  { from: outer[1],  to: inner[1], delay: 1.2,  dur: 1.8 },
  { from: outer[4],  to: inner[4], delay: 2.0,  dur: 1.6 },
];

/* ─── Component ───────────────────────────────── */
export default function HeroArt() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
      className="relative w-full max-w-[520px] mx-auto select-none"
    >
      <svg
        viewBox="0 0 500 530"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Center glow gradient */}
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#392cc1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#392cc1" stopOpacity="0"    />
          </radialGradient>

          {/* Node fill gradient */}
          <radialGradient id="nodeGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%"   stopColor="#534ad9" />
            <stop offset="100%" stopColor="#392cc1" />
          </radialGradient>

          {/* Outer node fill */}
          <radialGradient id="outerGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%"   stopColor="#6b63e0" />
            <stop offset="100%" stopColor="#392cc1" />
          </radialGradient>

          {/* Orange accent gradient */}
          <radialGradient id="accentGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#f97316" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0"    />
          </radialGradient>

          {/* Clip for art boundary */}
          <clipPath id="artClip">
            <rect x="0" y="0" width="500" height="530" />
          </clipPath>
        </defs>

        <g clipPath="url(#artClip)">

          {/* ── Background dot grid ── */}
          {Array.from({ length: 12 }, (_, row) =>
            Array.from({ length: 10 }, (_, col) => (
              <circle
                key={`dot-${row}-${col}`}
                cx={col * 55 - 10}
                cy={row * 50 - 5}
                r={1}
                fill="#392cc1"
                fillOpacity="0.08"
              />
            ))
          )}

          {/* ── Rotating outer decorative ring ── */}
          <circle
            cx={C.x} cy={C.y} r={225}
            stroke="#392cc1"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="3 14"
            className="spin-slow"
          />
          <circle
            cx={C.x} cy={C.y} r={240}
            stroke="#392cc1"
            strokeOpacity="0.05"
            strokeWidth="0.5"
            strokeDasharray="1 18"
            className="spin-reverse"
          />

          {/* ── Outer boundary circle (faint) ── */}
          <circle
            cx={C.x} cy={C.y} r={195}
            stroke="#392cc1"
            strokeOpacity="0.06"
            strokeWidth="1"
          />

          {/* ── Outer → inner connections (very faint) ── */}
          {outer.map((o, i) => (
            <g key={`outer-conn-${i}`}>
              <line
                x1={o.x} y1={o.y}
                x2={inner[i].x} y2={inner[i].y}
                stroke="#392cc1"
                strokeOpacity="0.12"
                strokeWidth="0.8"
                strokeDasharray="3 8"
                className="line-flow-slow"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
              <line
                x1={o.x} y1={o.y}
                x2={inner[(i + 1) % 6].x} y2={inner[(i + 1) % 6].y}
                stroke="#392cc1"
                strokeOpacity="0.07"
                strokeWidth="0.5"
              />
            </g>
          ))}

          {/* ── Hex ring (inner node to next) ── */}
          {inner.map((n, i) => {
            const next = inner[(i + 1) % 6];
            return (
              <line
                key={`hex-${i}`}
                x1={n.x} y1={n.y}
                x2={next.x} y2={next.y}
                stroke="#392cc1"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="5 7"
                className="line-flow"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            );
          })}

          {/* ── Cross diagonals (through center) ── */}
          {[[0, 3], [1, 4], [2, 5]].map(([a, b], i) => (
            <line
              key={`cross-${i}`}
              x1={inner[a].x} y1={inner[a].y}
              x2={inner[b].x} y2={inner[b].y}
              stroke="#392cc1"
              strokeOpacity="0.08"
              strokeWidth="0.6"
            />
          ))}

          {/* ── Spoke connections (center → each inner) ── */}
          {inner.map((n, i) => (
            <line
              key={`spoke-${i}`}
              x1={C.x} y1={C.y}
              x2={n.x} y2={n.y}
              stroke="#534ad9"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="6 5"
              className="line-flow"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}

          {/* ── Center ambient glow ── */}
          <circle cx={C.x} cy={C.y} r={90} fill="url(#centerGlow)" />

          {/* ── Pulse dots traveling along paths ── */}
          {pulses.map((p, i) => (
            <motion.circle
              key={`pulse-${i}`}
              r={3.5}
              fill="#534ad9"
              filter="url(#pulseGlow)"
              initial={{ cx: p.from.x, cy: p.from.y, opacity: 0 }}
              animate={{
                cx: [p.from.x, p.to.x, p.to.x],
                cy: [p.from.y, p.to.y, p.to.y],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: p.dur,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
                times: [0, 0.8, 1],
              }}
            />
          ))}

          {/* ── Outer nodes ── */}
          {outer.map((o, i) => (
            <motion.g
              key={`outer-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
            >
              {/* Glow ring */}
              <circle cx={o.x} cy={o.y} r={10} fill="#392cc1" fillOpacity="0.08" />
              {/* Node */}
              <circle
                cx={o.x} cy={o.y} r={5}
                fill="#392cc1"
                fillOpacity="0.6"
                stroke="#c3c0ff"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
            </motion.g>
          ))}

          {/* ── Inner nodes ── */}
          {inner.map((n, i) => {
            const { anchor, dx, dy } = labelOffset(n.angle);
            const isAccent = i === 1 || i === 4; // Agents + Pipelines get orange accent
            return (
              <motion.g
                key={`inner-${i}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.5, ease: "backOut" }}
              >
                {/* Outer glow ring */}
                <motion.circle
                  cx={n.x} cy={n.y} r={22}
                  fill={isAccent ? "#f97316" : "#392cc1"}
                  fillOpacity={isAccent ? "0.08" : "0.1"}
                  animate={{ r: [22, 28, 22], fillOpacity: [0.1, 0.04, 0.1] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Ring stroke */}
                <circle
                  cx={n.x} cy={n.y} r={15}
                  stroke={isAccent ? "#f97316" : "#534ad9"}
                  strokeOpacity={isAccent ? "0.5" : "0.4"}
                  strokeWidth="1"
                  fill="none"
                />
                {/* Node fill */}
                <circle
                  cx={n.x} cy={n.y} r={11}
                  fill={isAccent ? "#ea580c" : "url(#nodeGrad)"}
                  fillOpacity="0.9"
                />
                {/* Node inner dot */}
                <circle
                  cx={n.x} cy={n.y} r={3.5}
                  fill="white"
                  fillOpacity="0.8"
                />

                {/* Label */}
                <text
                  x={n.x + dx}
                  y={n.y + dy}
                  textAnchor={anchor as "middle" | "start" | "end"}
                  fontSize="9.5"
                  fontWeight="700"
                  fill="#392cc1"
                  fillOpacity="0.85"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="0.03em"
                >
                  {n.label}
                </text>
                <text
                  x={n.x + dx}
                  y={n.y + dy + 12}
                  textAnchor={anchor as "middle" | "start" | "end"}
                  fontSize="7.5"
                  fontWeight="400"
                  fill="#777587"
                  fillOpacity="0.75"
                  fontFamily="Inter, sans-serif"
                >
                  {n.sub}
                </text>
              </motion.g>
            );
          })}

          {/* ── Center orb ── */}
          <motion.g
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "backOut", delay: 0.2 }}
          >
            {/* Pulse rings */}
            {[46, 36, 28].map((r, i) => (
              <motion.circle
                key={`pulse-ring-${i}`}
                cx={C.x} cy={C.y} r={r}
                stroke="#534ad9"
                strokeOpacity="0.18"
                strokeWidth="1"
                fill="none"
                animate={{ r: [r, r + 14, r], strokeOpacity: [0.2, 0, 0.2] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: i * 0.9,
                }}
              />
            ))}

            {/* Outer border */}
            <circle
              cx={C.x} cy={C.y} r={30}
              stroke="#c3c0ff"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              fill="none"
            />

            {/* Fill with gradient */}
            <circle
              cx={C.x} cy={C.y} r={26}
              fill="#392cc1"
            />

            {/* Shine */}
            <circle
              cx={C.x - 7} cy={C.y - 7} r={8}
              fill="white"
              fillOpacity="0.12"
            />

            {/* Center label */}
            <text
              x={C.x} y={C.y - 3}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="white"
              fillOpacity="0.95"
              fontFamily="Manrope, sans-serif"
              letterSpacing="0.04em"
            >
              GEN
            </text>
            <text
              x={C.x} y={C.y + 11}
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="white"
              fillOpacity="0.95"
              fontFamily="Manrope, sans-serif"
              letterSpacing="0.04em"
            >
              AI
            </text>
          </motion.g>

          {/* ── Floating micro-badges (tech tokens) ── */}
          <motion.g
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            {/* Badge 1 — top-right area */}
            <motion.g
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="382" y="62" width="72" height="22" rx="11"
                fill="#e3dfff" stroke="#c3c0ff" strokeWidth="0.8" />
              <text x="418" y="77" textAnchor="middle"
                fontSize="8.5" fontWeight="700" fill="#372abf"
                fontFamily="Inter, sans-serif" letterSpacing="0.02em">
                GPT-4o
              </text>
            </motion.g>

            {/* Badge 2 — right side */}
            <motion.g
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <rect x="454" y="220" width="60" height="22" rx="11"
                fill="#ffdbcc" stroke="#ffb695" strokeWidth="0.8" />
              <text x="484" y="235" textAnchor="middle"
                fontSize="8.5" fontWeight="700" fill="#7b2f00"
                fontFamily="Inter, sans-serif" letterSpacing="0.02em">
                Claude
              </text>
            </motion.g>

            {/* Badge 3 — bottom-right */}
            <motion.g
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <rect x="370" y="450" width="82" height="22" rx="11"
                fill="#e3dfff" stroke="#c3c0ff" strokeWidth="0.8" />
              <text x="411" y="465" textAnchor="middle"
                fontSize="8.5" fontWeight="700" fill="#372abf"
                fontFamily="Inter, sans-serif" letterSpacing="0.02em">
                Embeddings
              </text>
            </motion.g>

            {/* Badge 4 — top-left */}
            <motion.g
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            >
              <rect x="38" y="64" width="70" height="22" rx="11"
                fill="#d5e0f8" stroke="#bcc7de" strokeWidth="0.8" />
              <text x="73" y="79" textAnchor="middle"
                fontSize="8.5" fontWeight="700" fill="#3c475a"
                fontFamily="Inter, sans-serif" letterSpacing="0.02em">
                Langchain
              </text>
            </motion.g>

            {/* Badge 5 — bottom-left */}
            <motion.g
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            >
              <rect x="10" y="452" width="58" height="22" rx="11"
                fill="#ffdbcc" stroke="#ffb695" strokeWidth="0.8" />
              <text x="39" y="467" textAnchor="middle"
                fontSize="8.5" fontWeight="700" fill="#7b2f00"
                fontFamily="Inter, sans-serif" letterSpacing="0.02em">
                AutoGen
              </text>
            </motion.g>
          </motion.g>

          {/* ── Tiny corner circuit traces ── */}
          {/* Top-right corner */}
          <g opacity="0.15">
            <path d="M 470 30 L 490 30 L 490 80" stroke="#392cc1" strokeWidth="1" fill="none" />
            <path d="M 480 30 L 480 50 L 500 50" stroke="#392cc1" strokeWidth="0.6" fill="none" />
            <circle cx="490" cy="80" r="2" fill="#392cc1" />
            <circle cx="480" cy="30" r="1.5" fill="#392cc1" />
          </g>
          {/* Bottom-left corner */}
          <g opacity="0.15">
            <path d="M 30 500 L 10 500 L 10 460" stroke="#392cc1" strokeWidth="1" fill="none" />
            <path d="M 20 500 L 20 480 L 0 480" stroke="#392cc1" strokeWidth="0.6" fill="none" />
            <circle cx="10" cy="460" r="2" fill="#392cc1" />
          </g>

          {/* ── Scan line (engineering/circuit feel) ── */}
          <motion.line
            x1="0" x2="500"
            y1="0" y2="0"
            stroke="#392cc1"
            strokeOpacity="0.06"
            strokeWidth="60"
            animate={{ y1: [-60, 590], y2: [-60, 590] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
          />

        </g>
      </svg>
    </motion.div>
  );
}
