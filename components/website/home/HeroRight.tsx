"use client";

import React, { useState, useEffect } from "react";

// const ORBIT_CHIPS = [
//     { label: "UI/UX Design", color: "#64b513", angle: 130, orbitR: 100 },
//     { label: "Engineering", color: "#0f9ecf", angle: 100, orbitR: 125 },
//     { label: "Product", color: "#64b513", angle: 5, orbitR: 70 },
//     { label: "Marketing", color: "#0f9ecf", angle: 216, orbitR: 175 },
//     { label: "Data Science", color: "#64b513", angle: 178, orbitR: 175 },
// ];

// ── Job cards (LEFT + RIGHT) ───────────────────────────────────────────────
const CARDS = [
    // LEFT
    {
        company: "Spotify",
        logo: "🎵",
        role: "Sr. Product Designer",
        location: "Remote",
        salary: "$120–150k",
        tags: ["Figma", "UX"],
        color: "#64b513",
        delay: "0s",
        rotate: "-3deg",
        top: "4%",
        left: "0%",
        side: "left",
        zIndex: 3,
    },

    {
        company: "Notion",
        logo: "📝",
        role: "Growth Marketer",
        location: "NYC",
        salary: "$95–115k",
        tags: ["SEO", "Analytics"],
        color: "#64b513",
        delay: "1s",
        rotate: "-2deg",
        top: "60%",
        left: "2%",
        side: "left",
        zIndex: 3,
    },

    // RIGHT
    {
        company: "Stripe",
        logo: "💳",
        role: "Frontend Engineer",
        location: "SF · Hybrid",
        salary: "$140–170k",
        tags: ["React", "TS"],
        color: "#0f9ecf",
        delay: "0.5s",
        rotate: "2deg",
        top: "18%",
        right: "0%",
        side: "right",
        zIndex: 4,
    },

    {
        company: "Vercel",
        logo: "▲",
        role: "DevOps Engineer",
        location: "Remote",
        salary: "$130–160k",
        tags: ["CI/CD", "AWS"],
        color: "#0f9ecf",
        delay: "1.5s",
        rotate: "3deg",
        top: "72%",
        right: "4%",
        side: "right",
        zIndex: 2,
    },
];

// ── Floating glow dots ─────────────────────────────────────────────────────
const DOTS = [
    {
        size: 160,
        top: "-5%",
        left: "52%",
        color: "#64b513",
        blur: 72,
        opacity: 0.15,
        dur: 9,
        delay: 0,
    },
    {
        size: 120,
        top: "62%",
        left: "68%",
        color: "#0f9ecf",
        blur: 60,
        opacity: 0.18,
        dur: 11,
        delay: 1.5,
    },
    {
        size: 70,
        top: "82%",
        left: "3%",
        color: "#0f9ecf",
        blur: 48,
        opacity: 0.14,
        dur: 7,
        delay: 0.8,
    },
    {
        size: 50,
        top: "12%",
        left: "78%",
        color: "#64b513",
        blur: 36,
        opacity: 0.2,
        dur: 6,
        delay: 2.5,
    },
];

export default function HeroRight() {
    const [mounted, setMounted] = useState(false);
    const [hovered, setHovered] = useState<number | null>(null);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <>
            <style>{`
        @keyframes floatY {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes floatCard {
          0%,100% { transform: rotate(var(--r)) translateY(0px); }
          50% { transform: rotate(var(--r)) translateY(-10px); }
        }

        @keyframes orbDrift {
          0%,100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.06); }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bubblePop {
          0% {
            opacity: 0;
            transform: scale(0.6);
          }
          70% {
            transform: scale(1.1);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulseGlow {
          0%,100% {
            box-shadow:
              0 0 0 0 rgba(100,181,19,0.45),
              0 8px 32px rgba(100,181,19,0.4);
          }
          50% {
            box-shadow:
              0 0 0 10px rgba(100,181,19,0),
              0 8px 32px rgba(100,181,19,0.4);
          }
        }

        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* ── Rings ───────────────────── */

        .spin-ring,
        .spin-ring-2,
        .spin-ring-3,
        .spin-ring-4 {
          position: absolute;
          top: 50%;
          left: 50%;
          border-radius: 50%;
          z-index: 4;
        }

        .spin-ring {
          width: 110px;
          height: 110px;
          margin: -55px 0 0 -55px;
          border: 1px dashed #64b5135a;
          animation: spinRing 12s linear infinite;
        }

        .spin-ring-2 {
          width: 160px;
          height: 160px;
          margin: -80px 0 0 -80px;
          border: 1.4px dashed #0f9fcf5c;
          animation: spinRing 20s linear infinite reverse;
        }

        /* ── Center Icon ─────────────── */

        .center-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 120px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          font-size: 20px;
          font-weight: 900;
          color: #fff;
          background: linear-gradient(135deg, #64b513, #0f9ecf);
          box-shadow:
            0 0 0 12px rgba(100,181,19,0.1),
            0 8px 32px rgba(100,181,19,0.4);
          animation: pulseGlow 2.5s ease-in-out infinite;
          z-index: 5;
        }

        /* ── Orbit Chips ─────────────── */

        .chip-inner {
          font-size: 10px;
          font-weight: 700;
          padding: 5px 12px;
          border-radius: 20px;
          white-space: nowrap;
          letter-spacing: 0.04em;
          border: 1px solid;
        }

        /* ── Cards ───────────────────── */

        .hero-card {
          position: absolute;
          width: 222px;
          background: rgba(15,15,20,0.72);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 18px;
          padding: 14px;
          backdrop-filter: blur(18px);
          cursor: pointer;
          transition: 0.3s;
          animation:
            fadeUp 0.5s ease both var(--card-delay),
            floatCard var(--card-dur) ease-in-out infinite var(--card-delay);
        }

        .hero-card:hover {
          border-color: var(--card-accent);
          box-shadow:
            0 12px 40px rgba(0,0,0,0.45),
            0 0 0 1px var(--card-accent);
          z-index: 20 !important;
        }

        .card-tag {
          font-size: 9px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 20px;
          letter-spacing: 0.05em;
        }
      `}</style>

            <div
                style={{
                    position: "relative",
                    width: "100%",
                    minWidth: 340,
                    height: 560,
                    flexShrink: 0,
                }}
            >
                {/* Ambient glow dots */}
                {DOTS.map((d, i) => (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            width: d.size,
                            height: d.size,
                            top: d.top,
                            left: d.left,
                            background: d.color,
                            borderRadius: "50%",
                            filter: `blur(${d.blur}px)`,
                            opacity: d.opacity,
                            animation: `orbDrift ${d.dur}s ease-in-out infinite`,
                            animationDelay: `${d.delay}s`,
                        }}
                    />
                ))}

                {/* Rings */}
                <div className="spin-ring" />
                <div className="spin-ring-2" />

                {CARDS.map((c, i) => (
                    <div
                        key={i}
                        className="hero-card"
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}
                        style={{
                            top: c.top,
                            left: c.side === "left" ? c.left : undefined,
                            right: c.side === "right" ? c.right : undefined,

                            "--r": c.rotate,
                            "--card-dur": `${4.5 + i * 0.5}s`,
                            "--card-delay": c.delay,
                            "--card-accent": c.color,
                            zIndex: c.zIndex,
                        } as React.CSSProperties}
                    >
                        {/* Accent line */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: 2,
                                background: `linear-gradient(90deg, transparent, ${c.color}, transparent)`,
                                borderRadius: "18px 18px 0 0",
                            }}
                        />

                        {/* Header */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 9,
                                marginBottom: 10,
                            }}
                        >
                            <div
                                style={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: 10,
                                    background: `${c.color}16`,
                                    border: `1px solid ${c.color}40`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 15,
                                }}
                            >
                                {c.logo}
                            </div>

                            <div style={{ flex: 1 }}>
                                <div
                                    style={{
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: "#fff",
                                    }}
                                >
                                    {c.company}
                                </div>

                                <div
                                    style={{
                                        fontSize: 9,
                                        color: "rgba(255,255,255,0.45)",
                                    }}
                                >
                                    {c.location}
                                </div>
                            </div>
                        </div>

                        {/* Role */}
                        <div
                            style={{
                                fontSize: 13,
                                fontWeight: 600,
                                color: "#f3f3f3",
                                marginBottom: 10,
                            }}
                        >
                            {c.role}
                        </div>

                        {/* Tags */}
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 5,
                                alignItems: "center",
                            }}
                        >
                            {c.tags.map((t) => (
                                <span
                                    key={t}
                                    className="card-tag"
                                    style={{
                                        background: `${c.color}16`,
                                        color: c.color,
                                        border: `1px solid ${c.color}30`,
                                    }}
                                >
                                    {t}
                                </span>
                            ))}

                            <span
                                style={{
                                    marginLeft: "auto",
                                    fontSize: 10,
                                    color: "rgba(255,255,255,0.4)",
                                    fontWeight: 700,
                                }}
                            >
                                {c.salary}
                            </span>
                        </div>

                        {/* Hover Button */}
                        <div
                            style={{
                                marginTop: hovered === i ? 12 : 0,
                                maxHeight: hovered === i ? 40 : 0,
                                overflow: "hidden",
                                transition: "0.3s",
                            }}
                        >
                            <button
                                style={{
                                    width: "100%",
                                    padding: "8px 0",
                                    borderRadius: 10,
                                    border: "none",
                                    background: `linear-gradient(135deg, ${c.color}, ${c.color === "#64b513" ? "#4a8a0e" : "#0a7faa"
                                        })`,
                                    color: "#fff",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                }}
                            >
                                Apply Now →
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}