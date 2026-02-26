import { useState, useEffect, useCallback, useRef } from "react";
import logoImage from "./logo.png";

import allanHeadshot from "./headshots/allanvu.jpg";
import meaganHeadshot from "./headshots/maegan.png";
import mayuriHeadshot from "./headshots/mayuri.jpg";
import namHeadshot from "./headshots/nam.jpg";
import neeorHeadshot from "./headshots/neeor.png";
import shahzaibHeadshot from "./headshots/shahzaib.png";
import sofeaHeadshot from "./headshots/sofea.jpg";
import sukhmanHeadshot from "./headshots/sukhman.png";

import aptamerDendrimerDiagram from "./pics-diagrams/aptamer-dendromere-diagram.png";
import aptamerDendrimerWhiteBgDiagram from "./pics-diagrams/aptamer-dendromere-whitebg.png";
import brainDiseaseDiagram from "./pics-diagrams/brain-disease.png";
import conclusionDiagram from "./pics-diagrams/conclusion-diagram.png";
import neuronDiseasedDiagram from "./pics-diagrams/neuron-diseased.png";
import plaqueBuildupDiagram from "./pics-diagrams/plaque-buildup.png";
import synapticDiagram from "./pics-diagrams/synaptic.png";
import tauProteinDiagram from "./pics-diagrams/tau-protein].png";

const impactImages = {
  brainScan: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=1200",
  labWork: "https://images.pexels.com/photos/5726789/pexels-photo-5726789.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

const THEME = {
  navy: "#0C0922",
  navyMid: "#0F2E61",
  blue: "#198AFC",
  blueDeep: "#12509A",
  gold: "#E9BD72",
  goldDeep: "#AE8D5D",
};

// ─── SVG Icon Components ────────────────────────────────────
const BrainIcon = ({ size = 80, color = THEME.gold }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 85V50" stroke={color} strokeWidth="3" strokeLinecap="round"/>
    <path d="M50 50C50 50 30 45 25 30C20 15 35 8 45 15C40 5 55 0 60 10C65 0 80 5 75 20C85 15 90 30 80 40C90 50 80 60 70 55C75 65 65 72 55 65C60 75 50 78 50 85" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="38" cy="25" r="3" fill={color} opacity="0.6"/>
    <circle cx="62" cy="20" r="3" fill={color} opacity="0.6"/>
    <circle cx="72" cy="38" r="3" fill={color} opacity="0.6"/>
    <circle cx="35" cy="42" r="3" fill={color} opacity="0.6"/>
    <circle cx="58" cy="55" r="3" fill={color} opacity="0.6"/>
    <circle cx="45" cy="35" r="2" fill={color} opacity="0.4"/>
    <circle cx="55" cy="30" r="2" fill={color} opacity="0.4"/>
    <circle cx="65" cy="48" r="2" fill={color} opacity="0.4"/>
  </svg>
);

const DNAHelix = ({ className = "", color = THEME.gold, opacity = 0.5, width = 120, height = 300, mirrored = false }) => (
  <svg
    className={className}
    width={width}
    height={height}
    viewBox="0 0 120 300"
    fill="none"
    style={{ opacity, transform: mirrored ? "scaleX(-1)" : "none" }}
  >
    {[0,1,2,3,4,5,6,7,8,9].map(i => {
      const y = i * 30 + 15;
      const x1 = 30 + Math.sin(i * 0.8) * 25;
      const x2 = 90 - Math.sin(i * 0.8) * 25;
      return (
        <g key={i}>
          <circle cx={x1} cy={y} r="4" fill={color}/>
          <circle cx={x2} cy={y} r="4" fill={color}/>
          <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth="1" opacity="0.65"/>
        </g>
      );
    })}
  </svg>
);

const HelixBackground = () => {
  const helixes = [
    { x: "5%", y: "8%", size: 0.95, floatDuration: 16, spinDuration: 42, delay: "0s", mirrored: false },
    { x: "18%", y: "58%", size: 0.8, floatDuration: 14, spinDuration: 36, delay: "1.2s", mirrored: true },
    { x: "42%", y: "4%", size: 0.72, floatDuration: 15, spinDuration: 40, delay: "0.8s", mirrored: false },
    { x: "60%", y: "62%", size: 0.88, floatDuration: 17, spinDuration: 46, delay: "1.6s", mirrored: true },
    { x: "78%", y: "14%", size: 0.84, floatDuration: 13, spinDuration: 34, delay: "0.4s", mirrored: false },
    { x: "90%", y: "56%", size: 1.0, floatDuration: 18, spinDuration: 48, delay: "2s", mirrored: true },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {helixes.map((helix, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            left: helix.x,
            top: helix.y,
            transformOrigin: "center",
            animation: `helixFloat ${helix.floatDuration}s ease-in-out ${helix.delay} infinite alternate`,
          }}
        >
          <div style={{ animation: `spinSlow ${helix.spinDuration}s linear ${helix.delay} infinite` }}>
            <div style={{ animation: `breathe ${8 + index}s ease-in-out ${helix.delay} infinite` }}>
              <DNAHelix
                width={120 * helix.size}
                height={300 * helix.size}
                color={THEME.gold}
                opacity={0.5}
                mirrored={helix.mirrored}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ElectrodeIcon = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
    <rect x="15" y="35" width="30" height="8" rx="2" fill={THEME.gold}/>
    <path d="M30 35V15" stroke={THEME.blue} strokeWidth="2"/>
    <circle cx="30" cy="12" r="5" stroke={THEME.blue} strokeWidth="2" fill="none"/>
    <path d="M28 12L30 9L32 12" stroke={THEME.blue} strokeWidth="1.5"/>
  </svg>
);

// ─── Animated Background Particles ──────────────────────────
const Particles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 10,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.x}%`,
          top: `${p.y}%`,
          width: p.size,
          height: p.size,
          borderRadius: "50%",
          background: p.id % 3 === 0 ? THEME.gold : THEME.blue,
          opacity: 0.3,
          animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
        }}/>
      ))}
    </div>
  );
};

// ─── Progress Bar ───────────────────────────────────────────
const ProgressBar = ({ current, total }) => (
  <div style={{
    position: "absolute", bottom: 0, left: 0, right: 0, height: 4, zIndex: 100,
    background: "rgba(255,255,255,0.1)",
  }}>
    <div style={{
      height: "100%", background: `linear-gradient(90deg, ${THEME.blue}, ${THEME.gold})`,
      width: `${(current / (total - 1)) * 100}%`,
      transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
    }}/>
  </div>
);

// ─── Step indicator ─────────────────────────────────────────
const StepHint = ({ step, total }) => (
  <div style={{
    position: "absolute", bottom: 16, right: 24, zIndex: 100,
    color: "rgba(255,255,255,0.35)", fontSize: 13,
    fontFamily: "'IBM Plex Mono', monospace",
    letterSpacing: 1,
  }}>
    {step + 1} / {total}
  </div>
);

// ─── Animated text reveal ───────────────────────────────────
const Reveal = ({ show, delay = 0, direction = "up", children, style = {} }) => {
  const transforms = {
    up: "translateY(40px)",
    down: "translateY(-40px)",
    left: "translateX(60px)",
    right: "translateX(-60px)",
    scale: "scale(0.8)",
    none: "none",
  };
  return (
    <div style={{
      opacity: show ? 1 : 0,
      transform: show ? "none" : transforms[direction],
      transition: `all 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
};

// ─── Scene wrapper ──────────────────────────────────────────
const Scene = ({ active, children, style = {} }) => (
  <div style={{
    position: "absolute", inset: 0,
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    opacity: active ? 1 : 0,
    transform: active ? "scale(1)" : "scale(0.92)",
    transition: "all 0.8s cubic-bezier(0.4,0,0.2,1)",
    pointerEvents: active ? "auto" : "none",
    padding: "40px 60px",
    ...style,
  }}>
    {children}
  </div>
);

// ─── Stat Card ──────────────────────────────────────────────
const StatCard = ({ number, label, show, delay = 0, color = THEME.blue }) => (
  <Reveal show={show} delay={delay} direction="scale">
    <div style={{
      textAlign: "center", padding: "24px 32px",
      background: "rgba(255,255,255,0.04)",
      borderRadius: 16, border: `1px solid ${color}33`,
      backdropFilter: "blur(10px)",
      minWidth: 180,
    }}>
      <div style={{ fontSize: 48, fontWeight: 800, color, lineHeight: 1 }}>{number}</div>
      <div style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", marginTop: 8, lineHeight: 1.4 }}>{label}</div>
    </div>
  </Reveal>
);

// ─── Solution Component Card ────────────────────────────────
const SolutionCard = ({ icon, title, subtitle, show, delay = 0, color = THEME.blue }) => (
  <Reveal show={show} delay={delay} direction="scale">
    <div style={{
      textAlign: "center", padding: "20px 16px",
      background: "rgba(255,255,255,0.03)",
      borderRadius: 16, border: `1px solid ${color}22`,
      width: 150, minHeight: 160,
      display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
    }}>
      <div style={{ fontSize: 36 }}>{icon}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color }}>{title}</div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", lineHeight: 1.3 }}>{subtitle}</div>
    </div>
  </Reveal>
);

// ─── Timeline Item ──────────────────────────────────────────
const TimelineItem = ({ month, items, show, delay = 0, side = "left" }) => (
  <Reveal show={show} delay={delay} direction={side === "left" ? "left" : "right"}>
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 16,
      flexDirection: side === "left" ? "row" : "row-reverse",
      textAlign: side === "left" ? "left" : "right",
      marginBottom: 8,
    }}>
      <div style={{
        background: `linear-gradient(135deg, ${THEME.gold}, ${THEME.goldDeep})`,
        color: "#0a0e1a", fontWeight: 800, fontSize: 13,
        padding: "6px 14px", borderRadius: 8, whiteSpace: "nowrap",
        minWidth: 56, textAlign: "center",
      }}>{month}</div>
      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.5 }}>
        {items.map((item, i) => <div key={i}>• {item}</div>)}
      </div>
    </div>
  </Reveal>
);

// ─── Benefit Chip ───────────────────────────────────────────
const BenefitChip = ({ icon, label, show, delay = 0 }) => (
  <Reveal show={show} delay={delay} direction="scale">
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      background: "rgba(91,192,235,0.08)", border: "1px solid rgba(91,192,235,0.2)",
      borderRadius: 12, padding: "14px 20px", minWidth: 220,
    }}>
      <span style={{ fontSize: 28 }}>{icon}</span>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.85)", fontWeight: 500 }}>{label}</span>
    </div>
  </Reveal>
);

// ─── Current Solution Card ──────────────────────────────────
const CurrentSolCard = ({ emoji, title, show, delay = 0 }) => (
  <Reveal show={show} delay={delay} direction="up">
    <div style={{
      textAlign: "center", padding: "18px 14px",
      background: "rgba(255,255,255,0.04)",
      borderRadius: 14, border: "1px solid rgba(255,255,255,0.08)",
      width: 140, minHeight: 100,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
    }}>
      <div style={{ fontSize: 32 }}>{emoji}</div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", fontWeight: 600, lineHeight: 1.3 }}>{title}</div>
    </div>
  </Reveal>
);

// ─── Arrow Annotation ──────────────────────────────────────
const ArrowAnnotation = ({ show, delay = 0, text, from, to, color = "rgba(91,192,235,0.9)" }) => {
  const annotationId = text.replace(/\s+/g, "-").toLowerCase();

  return (
    <Reveal show={show} delay={delay} direction="none" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient
            id={`line-grad-${annotationId}`}
            gradientUnits="userSpaceOnUse"
            x1={`${from.x}%`}
            y1={`${from.y}%`}
            x2={`${to.x}%`}
            y2={`${to.y}%`}
          >
            <stop offset="0%" stopColor={color} stopOpacity="0.55" />
            <stop offset="60%" stopColor={color} stopOpacity="0.85" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </linearGradient>
          <radialGradient id={`orb-grad-${annotationId}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="38%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </radialGradient>
        </defs>
        <line
          x1={`${from.x}%`}
          y1={`${from.y}%`}
          x2={`${to.x}%`}
          y2={`${to.y}%`}
          stroke={`url(#line-grad-${annotationId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx={`${to.x}%`} cy={`${to.y}%`} r="9" fill={color} opacity="0.2" />
        <circle cx={`${to.x}%`} cy={`${to.y}%`} r="6.2" fill={`url(#orb-grad-${annotationId})`} />
      </svg>

      <div
        style={{
          position: "absolute",
          left: `${from.x}%`,
          top: `${from.y}%`,
          transform: "translate(-50%, -50%)",
          background: "rgba(12,9,34,0.96)",
          border: `2px solid ${color}`,
          borderRadius: 12,
          padding: "12px 16px",
          color: "#FFFFFF",
          fontSize: 20,
          fontWeight: 800,
          backdropFilter: "blur(4px)",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </Reveal>
  );
};

// ─── Encased Image Panel ───────────────────────────────────
const ImagePanel = ({ src, alt, label, show, delay = 0, tint = THEME.blue, width = 220, height = 130 }) => (
  <Reveal show={show} delay={delay} direction="scale">
    <div style={{
      width,
      background: "rgba(255,255,255,0.03)",
      borderRadius: 14,
      border: `1px solid ${tint}33`,
      overflow: "hidden",
      boxShadow: `0 8px 24px ${tint}22`,
    }}>
      <div style={{ height, background: "#0b1120" }}>
        <img
          src={src}
          alt={alt}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.92 }}
        />
      </div>
      <div style={{
        fontSize: 11,
        color: "rgba(255,255,255,0.62)",
        padding: "8px 10px",
        fontFamily: "'IBM Plex Mono', monospace",
        letterSpacing: 0.4,
      }}>
        {label}
      </div>
    </div>
  </Reveal>
);

const LogoMark = ({ size = 112 }) => (
  <div style={{
    width: size,
    height: size,
    borderRadius: 22,
    border: `1px solid ${THEME.blue}55`,
    background: "rgba(255,255,255,0.03)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: `0 12px 30px ${THEME.blue}33, 0 0 0 1px ${THEME.gold}22 inset`,
    overflow: "hidden",
  }}>
    <img src={logoImage} alt="Aptonix logo" style={{ width: "88%", height: "88%", objectFit: "contain", display: "block" }} />
  </div>
);

// ═══════════════════════════════════════════════════════════
// MAIN PRESENTATION COMPONENT
// ═══════════════════════════════════════════════════════════
export default function AptonixPresentation() {
  const BASE_WIDTH = 1920;
  const BASE_HEIGHT = 1080;
  const [step, setStep] = useState(0);
  const totalSteps = 35;
  const containerRef = useRef(null);
  const [viewportSize, setViewportSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const teamMembers = [
    { name: "Meagan", role: "Team Lead", field: "Biomedical Eng. & Astrophysics", delay: 0.15, photo: meaganHeadshot },
    { name: "Neeor", role: "Wet Lab", field: "Biomedical Engineering", delay: 0.2, photo: neeorHeadshot },
    { name: "Sofea", role: "Wet Lab", field: "Cell, Molecular & Microbial Bio", delay: 0.25, photo: sofeaHeadshot },
    { name: "Sukhman", role: "Wet Lab", field: "Biological Sciences", delay: 0.3, photo: sukhmanHeadshot },
    { name: "Shahzaib", role: "Wet/Dry Lab", field: "Biological Sciences", delay: 0.35, photo: shahzaibHeadshot },
    { name: "Allan", role: "Dry Lab", field: "Biochem & Bioinformatics", delay: 0.35, photo: allanHeadshot },
    { name: "Nam", role: "Wet/Dry Lab", field: "Biochem & Bioinformatics", delay: 0.4, photo: namHeadshot },
    { name: "Mayuri", role: "Wet Lab & Mentor", field: "Biomedical Sciences", delay: 0.45, photo: mayuriHeadshot },
  ];

  const advance = useCallback(() => {
    setStep(s => Math.min(s + 1, totalSteps - 1));
  }, []);

  const goBack = useCallback(() => {
    setStep(s => Math.max(s - 1, 0));
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        advance();
      } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
        e.preventDefault();
        goBack();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [advance, goBack]);

  useEffect(() => {
    const handleResize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scene mapping: which steps belong to which scene
  const getScene = () => {
    if (step <= 1) return "title";
    if (step === 2) return "team";
    if (step >= 3 && step <= 5) return "problem";
    if (step >= 6 && step <= 7) return "stages";
    if (step >= 8 && step <= 10) return "importance";
    if (step >= 11 && step <= 17) return "current";
    if (step >= 18 && step <= 24) return "solution";
    if (step >= 25 && step <= 30) return "whyworks";
    if (step >= 31 && step <= 32) return "plan";
    if (step === 33) return "conclusiondiagram";
    if (step === 34) return "pitchclose";
    return "title";
  };
  const scene = getScene();
  const scale = Math.min(viewportSize.width / BASE_WIDTH, viewportSize.height / BASE_HEIGHT);

  return (
    <div
      ref={containerRef}
      onClick={advance}
      onContextMenu={(e) => { e.preventDefault(); goBack(); }}
      style={{
        width: "100vw", height: "100vh", overflow: "hidden",
        background: "#050810",
        fontFamily: "'Outfit', 'Segoe UI', sans-serif",
        color: "#fff", cursor: "pointer", position: "relative",
        userSelect: "none",
      }}
    >
      <div
        style={{
          width: BASE_WIDTH,
          height: BASE_HEIGHT,
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: "center center",
          overflow: "hidden",
          background: `radial-gradient(ellipse at 20% 50%, ${THEME.navyMid} 0%, ${THEME.navy} 45%, #050810 100%)`,
        }}
      >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes float {
          0% { transform: translate(0, 0); }
          100% { transform: translate(${Math.random()*30-15}px, ${Math.random()*30-15}px); }
        }
        @keyframes pulse { 0%,100% { opacity: 0.4; } 50% { opacity: 0.8; } }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes slideInFromBottom {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes flowArrow {
          0% { opacity: 0.3; transform: translateX(-5px); }
          50% { opacity: 1; transform: translateX(5px); }
          100% { opacity: 0.3; transform: translateX(-5px); }
        }
        @keyframes helixFloat {
          0% { transform: translate(0px, 0px); }
          50% { transform: translate(12px, -16px); }
          100% { transform: translate(-10px, 10px); }
        }
      `}</style>

      <Particles />
      <HelixBackground />
      <ProgressBar current={step} total={totalSteps} />
      <StepHint step={step} total={totalSteps} />

      {/* ═══ SCENE: TITLE ═══ */}
      <Scene active={scene === "title"}>
        <Reveal show={step >= 0} delay={0.2} direction="scale">
          <div style={{ animation: "breathe 4s ease-in-out infinite" }}>
            <LogoMark size={124} />
          </div>
        </Reveal>
        <Reveal show={step >= 0} delay={0.5} direction="up">
          <h1 style={{
            fontSize: 82, fontWeight: 900, letterSpacing: -2,
            background: `linear-gradient(135deg, ${THEME.gold} 0%, #F8DDA8 50%, ${THEME.gold} 100%)`,
            backgroundSize: "200% 200%",
            animation: "gradientShift 4s ease infinite",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            marginTop: 16,
          }}>Aptonix</h1>
        </Reveal>
        <Reveal show={step >= 0} delay={0.8} direction="up">
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.5)", fontWeight: 300, letterSpacing: 4, marginTop: 8 }}>
            UCalgary BIOMOD 2026
          </p>
        </Reveal>
        <Reveal show={step >= 1} delay={0.3} direction="up">
          <p style={{
            fontSize: 16, color: "rgba(25,138,252,0.78)", marginTop: 32,
            fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 1,
          }}>
            Early Alzheimer's Detection Through DNA Nanotechnology
          </p>
        </Reveal>
      </Scene>

      {/* ═══ SCENE: TEAM ═══ */}
      <Scene active={scene === "team"}>
        <Reveal show={scene === "team"} delay={0.1} direction="up">
          <h2 style={{
            fontSize: 48, fontWeight: 800, color: "#D4A84B", marginBottom: 44,
          }}>Our Team</h2>
        </Reveal>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 26,
          justifyContent: "center",
          width: "100%",
          maxWidth: 1220,
        }}>
          {teamMembers.map((m, i) => (
            <Reveal key={i} show={scene === "team"} delay={m.delay} direction="up">
              <div style={{
                width: 280, textAlign: "center", padding: "22px 14px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: 16, border: "1px solid rgba(91,192,235,0.22)",
              }}>
                <div style={{
                  width: 96, height: 96, borderRadius: "50%", margin: "0 auto 14px",
                  border: "3px solid rgba(91,192,235,0.45)", overflow: "hidden",
                  boxShadow: "0 8px 20px rgba(91,192,235,0.28)",
                }}>
                  <img
                    src={m.photo}
                    alt={`${m.name} headshot`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#fff" }}>{m.name}</div>
                <div style={{ fontSize: 16, color: "#5BC0EB", fontWeight: 700, marginTop: 4 }}>{m.role}</div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", marginTop: 8, lineHeight: 1.35 }}>{m.field}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Scene>

      {/* ═══ SCENE: PROBLEM ═══ */}
      <Scene active={scene === "problem"}>
        <Reveal show={step >= 3} delay={0.1} direction="up">
          <h2 style={{ fontSize: 46, fontWeight: 800, color: "#D4A84B", marginBottom: 12 }}>
            What is the Problem?
          </h2>
        </Reveal>
        <Reveal show={step >= 3} delay={0.4} direction="up">
          <p style={{ fontSize: 20, color: "rgba(255,255,255,0.7)", maxWidth: 700, textAlign: "center", lineHeight: 1.6, marginBottom: 32 }}>
            Alzheimer's disease is a neurodegenerative disease that causes dementia, progressively destroying memory and cognitive function.
          </p>
        </Reveal>

        <div style={{ display: "flex", gap: 32, marginBottom: 36 }}>
          <StatCard number="1 in 13" label="adults over 65 develop Alzheimer's" show={step >= 4} delay={0.1} color="#5BC0EB" />
          <StatCard number="1 in 3" label="adults over 85 develop Alzheimer's" show={step >= 4} delay={0.3} color="#D4A84B" />
        </div>

        <div style={{ display: "flex", gap: 16, marginBottom: 22 }}>
          <ImagePanel
            src={brainDiseaseDiagram}
            alt="Alzheimer's brain disease illustration"
            label="Pathology context"
            show={step >= 4}
            delay={0.2}
            tint="#5BC0EB"
            width={240}
            height={130}
          />
          <ImagePanel
            src={impactImages.brainScan}
            alt="Brain scan imaging"
            label="Clinical imaging reality"
            show={step >= 5}
            delay={0.3}
            tint="#D4A84B"
            width={240}
            height={130}
          />
          <ImagePanel
            src={neuronDiseasedDiagram}
            alt="Diseased neuron visualization"
            label="Neuronal degeneration"
            show={step >= 5}
            delay={0.4}
            tint="#4CAF50"
            width={240}
            height={130}
          />
        </div>

        <Reveal show={step >= 5} delay={0.2} direction="up">
          <div style={{
            display: "flex", alignItems: "center", gap: 0,
            background: "rgba(255,255,255,0.03)", borderRadius: 16, padding: "20px 32px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {[
              { label: "Preclinical", sub: "No symptoms", color: "#4CAF50" },
              { label: "Mild Cognitive\nImpairment", sub: "Subtle memory loss", color: "#FFC107" },
              { label: "Dementia", sub: "Severe decline", color: "#F44336" },
            ].map((stage, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ textAlign: "center", padding: "0 20px" }}>
                  <div style={{ width: 14, height: 14, borderRadius: "50%", background: stage.color, margin: "0 auto 8px", boxShadow: `0 0 12px ${stage.color}66` }}/>
                  <div style={{ fontSize: 15, fontWeight: 700, color: stage.color, whiteSpace: "pre-line" }}>{stage.label}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{stage.sub}</div>
                </div>
                {i < 2 && (
                  <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 24, padding: "0 8px", animation: "flowArrow 2s ease-in-out infinite" }}>→</div>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </Scene>

      {/* ═══ SCENE: STAGES ═══ */}
      <Scene active={scene === "stages"}>
        <Reveal show={step >= 6} delay={0.1} direction="up">
          <h2 style={{ fontSize: 42, fontWeight: 800, color: "#D4A84B", marginBottom: 8 }}>
            Disease Progression & Biomarkers
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", marginBottom: 36, textAlign: "center" }}>
            The hallmarks of Alzheimer's disease at the molecular level
          </p>
        </Reveal>

        <div style={{ display: "flex", gap: 24, marginBottom: 32 }}>
          {[
            { emoji: "🧬", title: "β-Amyloid Plaque\nBuildup", color: "#F44336" },
            { emoji: "🔗", title: "Tau Protein\nTangles", color: "#FF9800" },
            { emoji: "⚡", title: "Synaptic\nDysfunction", color: "#FFC107" },
            { emoji: "🧠", title: "Brain\nShrinkage", color: "#9C27B0" },
            { emoji: "💀", title: "Neuronal\nDeath", color: "#F44336" },
          ].map((b, i) => (
            <Reveal key={i} show={step >= 6} delay={0.15 + i * 0.1} direction="up">
              <div style={{
                textAlign: "center", padding: "20px 14px", width: 130,
                background: "rgba(255,255,255,0.03)", borderRadius: 14,
                border: `1px solid ${b.color}22`,
              }}>
                <div style={{ fontSize: 36, marginBottom: 8 }}>{b.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: b.color, whiteSpace: "pre-line", lineHeight: 1.4 }}>{b.title}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal show={step >= 7} delay={0.2} direction="up">
          <div style={{
            display: "flex", gap: 0, alignItems: "stretch",
            background: "rgba(255,255,255,0.02)", borderRadius: 16, overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {[
              { stage: "Early", symptoms: ["Memory loss", "Difficulty learning", "Mild mood changes"], color: "#4CAF50", emoji: "🟢" },
              { stage: "Moderate", symptoms: ["Confusion", "Behavioral changes", "Needs daily help"], color: "#FFC107", emoji: "🟡" },
              { stage: "Severe", symptoms: ["Loss of speech", "Physical decline", "Full dependence"], color: "#F44336", emoji: "🔴" },
            ].map((s, i) => (
              <div key={i} style={{
                flex: 1, padding: "24px 24px", textAlign: "center",
                borderRight: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.color, marginBottom: 12 }}>{s.emoji} {s.stage}</div>
                {s.symptoms.map((sym, j) => (
                  <div key={j} style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 4 }}>{sym}</div>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          <ImagePanel src={plaqueBuildupDiagram} alt="Plaque buildup" label="β-Amyloid plaque" show={step >= 7} delay={0.15} tint="#F44336" width={170} height={88} />
          <ImagePanel src={tauProteinDiagram} alt="Tau protein tangles" label="Tau tangles" show={step >= 7} delay={0.22} tint="#FF9800" width={170} height={88} />
          <ImagePanel src={synapticDiagram} alt="Synaptic dysfunction" label="Synaptic loss" show={step >= 7} delay={0.29} tint="#FFC107" width={170} height={88} />
        </div>
      </Scene>

      {/* ═══ SCENE: IMPORTANCE ═══ */}
      <Scene active={scene === "importance"}>
        <Reveal show={step >= 8} delay={0.1} direction="up">
          <h2 style={{ fontSize: 46, fontWeight: 800, color: "#D4A84B", marginBottom: 8 }}>
            Why is it Important?
          </h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 36, textAlign: "center", maxWidth: 650 }}>
            Preventative healthcare for early Alzheimer's detection supports the UN Sustainability Goals
          </p>
        </Reveal>

        <div style={{ display: "flex", gap: 40, maxWidth: 850, width: "100%" }}>
          <Reveal show={step >= 9} delay={0.2} direction="left" style={{ flex: 1 }}>
            <div style={{
              background: "rgba(76,175,80,0.08)", border: "1px solid rgba(76,175,80,0.2)",
              borderRadius: 20, padding: "28px 24px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 10, background: "#4CAF50",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, fontWeight: 900, color: "#fff",
                }}>3</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#4CAF50" }}>Good Health</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>& Well-Being</div>
                </div>
              </div>
              {["Improved quality of life", "Better patient decision-making", "Lower healthcare system burdens", "Reduced institutionalization"].map((item, i) => (
                <div key={i} style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", padding: "6px 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                  ✦ {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal show={step >= 10} delay={0.2} direction="right" style={{ flex: 1 }}>
            <div style={{
              background: "rgba(233,30,99,0.08)", border: "1px solid rgba(233,30,99,0.2)",
              borderRadius: 20, padding: "28px 24px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 10, background: "#E91E63",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 900, color: "#fff",
                }}>10</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#E91E63" }}>Reduced</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Inequalities</div>
                </div>
              </div>
              {["Financial equity gap", "Healthcare wealth inequality", "Gender-based health inequity", "Rural access barriers"].map((item, i) => (
                <div key={i} style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", padding: "6px 0", borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                  ✦ {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Scene>

      {/* ═══ SCENE: CURRENT SOLUTIONS ═══ */}
      <Scene active={scene === "current"}>
        <Reveal show={step >= 11} delay={0.1} direction="up">
          <h2 style={{ fontSize: 42, fontWeight: 800, color: "#D4A84B", marginBottom: 8 }}>
            Current Solutions
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>
            Viable individually, but no universal gold standard exists
          </p>
        </Reveal>

        <div style={{ display: "flex", gap: 18, marginBottom: 32, flexWrap: "wrap", justifyContent: "center" }}>
          <CurrentSolCard emoji="📝" title="Neuropsychological Tests" show={step >= 12} delay={0.1} />
          <CurrentSolCard emoji="💉" title="Cerebrospinal Fluid Analysis" show={step >= 13} delay={0.1} />
          <CurrentSolCard emoji="🩸" title="Antibody Blood Tests" show={step >= 14} delay={0.1} />
          <CurrentSolCard emoji="🔬" title="PET Scans" show={step >= 15} delay={0.1} />
          <CurrentSolCard emoji="🧲" title="MRI Scans" show={step >= 16} delay={0.1} />
        </div>

        <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
          <ImagePanel
            src={impactImages.brainScan}
            alt="MRI/CT monitor imagery"
            label="High-cost imaging dependency"
            show={step >= 16}
            delay={0.15}
            tint="#5BC0EB"
            width={260}
            height={125}
          />
          <ImagePanel
            src={impactImages.labWork}
            alt="Laboratory work"
            label="Specialized lab infrastructure"
            show={step >= 17}
            delay={0.24}
            tint="#D4A84B"
            width={260}
            height={125}
          />
        </div>

        <Reveal show={step >= 17} delay={0.2} direction="scale">
          <div style={{
            background: "linear-gradient(135deg, rgba(212,168,75,0.15), rgba(212,168,75,0.05))",
            border: "2px solid rgba(212,168,75,0.3)",
            borderRadius: 20, padding: "24px 40px", textAlign: "center",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(circle at center, rgba(212,168,75,0.1) 0%, transparent 70%)",
            }}/>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#D4A84B", position: "relative" }}>
              ⚠️ Missing: A Universal Gold Standard
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 8, position: "relative", maxWidth: 500 }}>
              Most methods depend on late-stage pathologies. We need something affordable, sensitive, non-invasive, and able to detect Alzheimer's preclinically.
            </div>
          </div>
        </Reveal>
      </Scene>

      {/* ═══ SCENE: PROPOSED SOLUTION ═══ */}
      <Scene active={scene === "solution"}>
        <Reveal show={scene === "solution"} delay={0.12} direction="scale" style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{
            width: 1820,
            height: 980,
            position: "relative",
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid rgba(156,39,176,0.35)",
            boxShadow: "0 20px 50px rgba(156,39,176,0.25)",
            background: "rgba(255,255,255,0.02)",
          }}>
            <div style={{
              position: "absolute",
              left: "20%",
              right: "20%",
              top: "12%",
              bottom: "18%",
              background: "#ffffff",
              borderRadius: 16,
              border: "1px solid rgba(12,9,34,0.25)",
              boxShadow: "0 12px 28px rgba(0,0,0,0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}>
              <img
                src={aptamerDendrimerWhiteBgDiagram}
                alt="Aptamer dendrimer biosensor complex"
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
              />
            </div>

            <div style={{
              position: "absolute",
              left: 22,
              right: 22,
              top: 18,
              display: "flex",
              justifyContent: "space-between",
              pointerEvents: "none",
            }}>
              <div style={{
                background: "rgba(12,9,34,0.74)",
                border: "1px solid rgba(212,168,75,0.35)",
                borderRadius: 12,
                padding: "10px 14px",
                fontSize: 20,
                fontWeight: 700,
                color: "#E9BD72",
                backdropFilter: "blur(4px)",
              }}>
                Our Proposed Solution
              </div>
              <div style={{
                background: "rgba(12,9,34,0.68)",
                border: "1px solid rgba(91,192,235,0.35)",
                borderRadius: 12,
                padding: "10px 14px",
                fontSize: 20,
                fontWeight: 700,
                color: "rgba(255,255,255,0.85)",
                backdropFilter: "blur(4px)",
              }}>
                DNA-based electrochemical biosensor
              </div>
            </div>

            <ArrowAnnotation
              show={step >= 19}
              delay={0.05}
              text="Aptamer for detection"
              from={{ x: 10, y: 82 }}
              to={{ x: 24.8, y: 65 }}
              color="#1E88E5"
            />
            <ArrowAnnotation
              show={step >= 20}
              delay={0.05}
              text="Methylene blue for signal conversion"
              from={{ x: 11, y: 24 }}
              to={{ x: 37, y: 37.9 }}
              color="#00ACC1"
            />
            <ArrowAnnotation
              show={step >= 21}
              delay={0.05}
              text="Reusability with TMSD"
              from={{ x: 86, y: 22 }}
              to={{ x: 54, y: 37.2 }}
              color="#8E24AA"
            />
            <ArrowAnnotation
              show={step >= 22}
              delay={0.05}
              text="Dendrimer scaffold"
              from={{ x: 88, y: 82 }}
              to={{ x: 67, y: 61 }}
              color="#FF7043"
            />
            <ArrowAnnotation
              show={step >= 23}
              delay={0.05}
              text="Electrode for electrochemical signal"
              from={{ x: 50, y: 90 }}
              to={{ x: 50, y: 78.5 }}
              color="#D4A84B"
            />

          </div>
        </Reveal>
      </Scene>

      {/* ═══ SCENE: WHY IT WORKS ═══ */}
      <Scene active={scene === "whyworks"}>
        <Reveal show={step >= 25} delay={0.1} direction="up">
          <h2 style={{ fontSize: 42, fontWeight: 800, color: "#D4A84B", marginBottom: 32 }}>
            Why Does This Solution Work?
          </h2>
        </Reveal>

        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16,
          maxWidth: 600,
        }}>
          <BenefitChip icon="⏱️" label="Earlier Detection" show={step >= 26} delay={0.1} />
          <BenefitChip icon="♻️" label="Environmentally Friendly" show={step >= 27} delay={0.1} />
          <BenefitChip icon="⚖️" label="Ethical & Affordable" show={step >= 28} delay={0.1} />
          <BenefitChip icon="🏭" label="Scalable Manufacturing" show={step >= 28} delay={0.2} />
          <BenefitChip icon="🩹" label="Minimally Invasive" show={step >= 29} delay={0.1} />
          <BenefitChip icon="🏥" label="Broad Accessibility" show={step >= 30} delay={0.1} />
        </div>
      </Scene>

      {/* ═══ SCENE: PLAN ═══ */}
      <Scene active={scene === "plan"}>
        <Reveal show={step >= 31} delay={0.1} direction="up">
          <h2 style={{ fontSize: 42, fontWeight: 800, color: "#D4A84B", marginBottom: 6 }}>
            What is Our Plan?
          </h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>
            Wet Lab experimentation + Dry Lab computational modelling
          </p>
        </Reveal>

        <div style={{ display: "flex", gap: 32, maxWidth: 850, width: "100%", marginBottom: 28 }}>
          <Reveal show={step >= 31} delay={0.3} direction="left" style={{ flex: 1 }}>
            <div style={{
              background: "rgba(91,192,235,0.06)", border: "1px solid rgba(91,192,235,0.15)",
              borderRadius: 18, padding: "22px 20px",
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#5BC0EB", marginBottom: 14 }}>🔬 Wet Lab</div>
              {["Prepare aptamer receptor", "Prepare dendrimer scaffold", "Assemble full biosensor", "Validate with electrochem. testing"].map((item, i) => (
                <div key={i} style={{
                  fontSize: 13, color: "rgba(255,255,255,0.7)", padding: "8px 0",
                  borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{ color: "#5BC0EB", fontSize: 8 }}>●</span> {item}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal show={step >= 31} delay={0.5} direction="right" style={{ flex: 1 }}>
            <div style={{
              background: "rgba(212,168,75,0.06)", border: "1px solid rgba(212,168,75,0.15)",
              borderRadius: 18, padding: "22px 20px",
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#D4A84B", marginBottom: 14 }}>💻 Dry Lab</div>
              {["Model molecular interactions", "Optimize biosensor binding", "Simulate signal transduction", "3D model assembly"].map((item, i) => (
                <div key={i} style={{
                  fontSize: 13, color: "rgba(255,255,255,0.7)", padding: "8px 0",
                  borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{ color: "#D4A84B", fontSize: 8 }}>●</span> {item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div style={{ marginBottom: 18 }}>
          <ImagePanel
            src={aptamerDendrimerDiagram}
            alt="Aptamer dendrimer assembly"
            label="Component-level assembly visualization"
            show={step >= 32}
            delay={0.14}
            tint="#5BC0EB"
            width={420}
            height={120}
          />
        </div>

        {/* Timeline */}
        <Reveal show={step >= 32} delay={0.1} direction="up">
          <div style={{
            background: "rgba(255,255,255,0.02)", borderRadius: 18, padding: "24px 28px",
            border: "1px solid rgba(255,255,255,0.05)", maxWidth: 850, width: "100%",
          }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#D4A84B", marginBottom: 16, textAlign: "center" }}>
              📅 Timeline: March — August 2026
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { month: "MAR–APR", items: ["System modelling", "Literature review", "Order materials"], color: "#5BC0EB" },
                { month: "MAY–JUN", items: ["Lab experimentation", "Electrode simulation", "Component validation"], color: "#D4A84B" },
                { month: "JUL–AUG", items: ["Full assembly", "Signal testing", "Final validation"], color: "#4CAF50" },
              ].map((t, i) => (
                <Reveal key={i} show={step >= 32} delay={0.2 + i * 0.15} direction="up">
                  <div style={{
                    background: `${t.color}0A`, borderRadius: 12, padding: "14px 16px",
                    border: `1px solid ${t.color}22`,
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: t.color, marginBottom: 8 }}>{t.month}</div>
                    {t.items.map((item, j) => (
                      <div key={j} style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 3 }}>• {item}</div>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </Scene>

      {/* ═══ SCENE: CONCLUSION DIAGRAM ═══ */}
      <Scene active={scene === "conclusiondiagram"}>
        <Reveal show={step >= 33} delay={0.15} direction="up" style={{ width: "100%", textAlign: "center" }}>
          <h2 style={{
            fontSize: 40, fontWeight: 800,
            background: `linear-gradient(135deg, ${THEME.gold}, #F8DDA8)`,
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            marginBottom: 18,
          }}>
            Conclusion Diagram
          </h2>
        </Reveal>
        <Reveal show={step >= 33} delay={0.24} direction="scale" style={{ width: "100%", flex: 1, display: "flex", justifyContent: "center" }}>
          <div style={{
            width: 1760,
            height: 900,
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid rgba(156,39,176,0.35)",
            boxShadow: "0 20px 50px rgba(156,39,176,0.25)",
            background: "rgba(255,255,255,0.02)",
          }}>
            <img
              src={conclusionDiagram}
              alt="Conclusion diagram"
              style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
            />
          </div>
        </Reveal>
      </Scene>

      {/* ═══ SCENE: PITCH CLOSE ═══ */}
      <Scene active={scene === "pitchclose"}>
        <Reveal show={step >= 34} delay={0.1} direction="scale">
          <div style={{ animation: "breathe 4s ease-in-out infinite", marginBottom: 18 }}>
            <LogoMark size={124} />
          </div>
        </Reveal>
        <Reveal show={step >= 34} delay={0.22} direction="up">
          <h2 style={{
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: -1,
            background: `linear-gradient(135deg, ${THEME.gold} 0%, #F8DDA8 50%, ${THEME.gold} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
            marginBottom: 14,
          }}>
            Thank You
          </h2>
        </Reveal>
        <Reveal show={step >= 34} delay={0.34} direction="up">
          <p style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.85)",
            textAlign: "center",
            maxWidth: 980,
            lineHeight: 1.5,
          }}>
            Aptonix brings preclinical Alzheimer's screening closer to real-world accessibility.
          </p>
        </Reveal>
        <Reveal show={step >= 34} delay={0.46} direction="up">
          <div style={{
            marginTop: 30,
            padding: "12px 28px",
            borderRadius: 12,
            background: "rgba(233,189,114,0.12)",
            border: "1px solid rgba(233,189,114,0.34)",
            fontSize: 17,
            fontWeight: 700,
            color: THEME.gold,
            letterSpacing: 0.4,
          }}>
            Aptonix — UCalgary BIOMOD 2026
          </div>
        </Reveal>
      </Scene>

      {/* Click hint on first slide */}
      {step === 0 && (
        <div style={{
          position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
          color: "rgba(255,255,255,0.25)", fontSize: 13,
          fontFamily: "'IBM Plex Mono', monospace",
          animation: "pulse 2s ease-in-out infinite",
        }}>
          Click anywhere or press → to advance
        </div>
      )}
      </div>
    </div>
  );
}
