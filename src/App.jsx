import { useMemo, useState } from "react";
import logo from "./assets/logo.png";

export default function App() {
  // Brand / Theme (Premium SaaS style, green)
  const theme = useMemo(
    () => ({
      bg: "#f6fbf7",
      card: "#ffffff",
      text: "#0f172a",
      muted: "rgba(15, 23, 42, 0.72)",
      line: "rgba(15, 23, 42, 0.10)",

      // Green accents
      accent: "#22c55e",
      accent2: "#10b981",
      accentSoft: "rgba(34, 197, 94, 0.14)",
      accentRing: "rgba(34, 197, 94, 0.22)",

      darkFooter: "#0b1220",
      shadow: "0 18px 60px rgba(2, 6, 23, 0.10)",
      shadowSoft: "0 12px 34px rgba(2, 6, 23, 0.08)",
      max: 1180,
    }),
    []
  );

  const linkedinUrl = "https://www.linkedin.com/company/nexlify-work/";

  // Contact info
  const email = "info@nexlify.work";
  const whatsappDisplay = "+92 312-3456789";
  const whatsappNumber = "923123456789";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Nexlify Work! I want to discuss a project."
  )}`;

  // Formspree
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mykyjqkw";
  const [status, setStatus] = useState("idle");
  const [statusMsg, setStatusMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setStatusMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        setStatusMsg("Message sent ✅ We’ll get back to you soon.");
        form.reset();
      } else {
        const data = await res.json().catch(() => null);
        setStatus("error");
        setStatusMsg(data?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Network error. Please check your internet and try again.");
    }
  }

  const testimonials = [
    {
      quote:
        "Nexlify Work understood our workflow and shipped automation that saved us hours every week. Clean delivery and great communication.",
      name: "Client Name",
      role: "Operations Lead (replace)",
    },
    {
      quote:
        "Fast, reliable, and easy to work with. The web app was delivered with a clear plan and solid architecture.",
      name: "Client Name",
      role: "Founder (replace)",
    },
    {
      quote:
        "Their integrations connected our tools smoothly (CRM + payments + reporting). Everything feels stable and maintainable.",
      name: "Client Name",
      role: "Product Manager (replace)",
    },
  ];
  const [tIndex, setTIndex] = useState(0);

  const Container = ({ children, style }) => (
    <div
      style={{
        maxWidth: theme.max,
        margin: "0 auto",
        padding: "0 20px",
        ...style,
      }}
    >
      {children}
    </div>
  );

  const SectionTitle = ({ title, subtitle, align = "left" }) => (
    <div style={{ textAlign: align }}>
      <div
        style={{
          fontSize: 42,
          lineHeight: 1.05,
          letterSpacing: "-0.9px",
          color: theme.text,
          fontWeight: 900,
          margin: 0,
        }}
      >
        {title}
      </div>
      <div
        style={{
          width: 86,
          height: 4,
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`,
          marginTop: 12,
          marginLeft: align === "center" ? "auto" : 0,
          marginRight: align === "center" ? "auto" : 0,
          borderRadius: 999,
        }}
      />
      {subtitle ? (
        <div
          style={{
            marginTop: 14,
            color: theme.muted,
            maxWidth: 760,
            fontSize: 16,
            lineHeight: 1.8,
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );

  // Premium button
  const Btn = ({
    children,
    href,
    onClick,
    variant = "primary",
    target,
    rel,
    style,
  }) => {
    const isPrimary = variant === "primary";
    const isGhost = variant === "ghost";
    return (
      <a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        className="nw-btn"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          padding: "14px 18px",
          borderRadius: 16,
          textDecoration: "none",
          fontWeight: 900,
          fontSize: 14,
          border: isPrimary ? "none" : `1px solid ${theme.line}`,
          background: isPrimary
            ? `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`
            : isGhost
            ? "rgba(255,255,255,0.65)"
            : "white",
          color: isPrimary ? "white" : theme.text,
          boxShadow: isPrimary
            ? "0 16px 34px rgba(34,197,94,0.26)"
            : theme.shadowSoft,
          backdropFilter: isGhost ? "blur(8px)" : "none",
          WebkitBackdropFilter: isGhost ? "blur(8px)" : "none",
          ...style,
        }}
      >
        {children}
        {isPrimary ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7 17L17 7" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <path d="M10 7h7v7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </a>
    );
  };

  const Card = ({ children, style, hover = true }) => (
    <div
      className={hover ? "nw-card" : ""}
      style={{
        background: theme.card,
        border: `1px solid ${theme.line}`,
        borderRadius: 22,
        padding: 22,
        boxShadow: theme.shadowSoft,
        ...style,
      }}
    >
      {children}
    </div>
  );

  const SocialIcon = ({ href, label, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="nw-btn"
      style={{
        width: 42,
        height: 42,
        borderRadius: 14,
        border: "1px solid rgba(255,255,255,0.18)",
        background: "rgba(255,255,255,0.07)",
        display: "grid",
        placeItems: "center",
        textDecoration: "none",
      }}
    >
      {children}
    </a>
  );

  const Pill = ({ children }) => (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 12px",
        borderRadius: 999,
        border: `1px solid ${theme.line}`,
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 14px 34px rgba(2,6,23,0.05)",
        fontSize: 12,
        fontWeight: 900,
        color: theme.text,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
        }}
      />
      {children}
    </span>
  );

  // Icons
  const Icon = ({ type }) => {
    const common = { width: 46, height: 46, viewBox: "0 0 24 24", fill: "none" };
    const stroke = theme.text;
    const accent = theme.accent;

    if (type === "automation")
      return (
        <svg {...common}>
          <path d="M7 7h10v10H7V7Z" stroke={stroke} strokeWidth="1.7" />
          <path
            d="M4 12h3M17 12h3M12 4v3M12 17v3"
            stroke={accent}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M9 12h6" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    if (type === "web")
      return (
        <svg {...common}>
          <rect x="4" y="6" width="16" height="12" rx="2" stroke={stroke} strokeWidth="1.7" />
          <path d="M4 9h16" stroke={accent} strokeWidth="1.7" />
          <path d="M8 14h4" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    if (type === "api")
      return (
        <svg {...common}>
          <path
            d="M7 8h10M7 12h10M7 16h7"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M4.5 6.5h15v11h-15v-11Z" stroke={accent} strokeWidth="1.7" />
        </svg>
      );

    if (type === "data")
      return (
        <svg {...common}>
          <path
            d="M6 7h12M6 12h12M6 17h12"
            stroke={stroke}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M7 7v10" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    if (type === "predict")
      return (
        <svg {...common}>
          <path
            d="M5 17l5-6 4 3 5-8"
            stroke={accent}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M4 6v12h16" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    return (
      <svg {...common}>
        <path
          d="M8 10a4 4 0 1 1 8 0v2a4 4 0 1 1-8 0v-2Z"
          stroke={stroke}
          strokeWidth="1.7"
        />
        <path d="M9 12h6" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M12 6V4" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  };

  // Premium hero illustration (green)
  const HeroArtAIData = () => (
    <svg width="100%" height="100%" viewBox="0 0 560 420" style={{ maxWidth: 560 }}>
      <defs>
        <linearGradient id="bgG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={theme.accent} stopOpacity="0.20" />
          <stop offset="1" stopColor={theme.accent2} stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="cardG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.86" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="#020617" floodOpacity="0.14" />
        </filter>
      </defs>

      <rect x="18" y="28" width="524" height="344" rx="34" fill="url(#bgG)" />

      <g filter="url(#softShadow)">
        <rect x="70" y="68" width="220" height="64" rx="18" fill="url(#cardG)" />
        <rect x="88" y="88" width="58" height="26" rx="13" fill={theme.accent} opacity="0.92" />
        <text x="117" y="106" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">
          AI
        </text>
        <text x="155" y="106" fontSize="12" fontWeight="900" fill="rgba(15,23,42,0.78)">
          Automation
        </text>
        <circle cx="268" cy="100" r="6" fill={theme.accent2} opacity="0.9" />
      </g>

      <g opacity="0.96">
        <path
          d="M150 240 C 205 180, 255 165, 310 200 C 360 232, 405 220, 455 170"
          fill="none"
          stroke={theme.accent}
          strokeOpacity="0.50"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {[
          [150, 240],
          [210, 190],
          [270, 178],
          [315, 205],
          [380, 225],
          [455, 170],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="10" fill="#fff" opacity="0.95" />
            <circle cx={x} cy={y} r="6" fill={theme.accent2} opacity="0.92" />
          </g>
        ))}
      </g>

      <g filter="url(#softShadow)">
        <rect x="245" y="118" width="260" height="198" rx="22" fill="url(#cardG)" stroke="rgba(15,23,42,0.10)" />
        <rect x="266" y="146" width="218" height="14" rx="7" fill="rgba(15,23,42,0.08)" />
        <rect x="266" y="172" width="170" height="10" rx="5" fill="rgba(15,23,42,0.08)" />
        <rect x="266" y="192" width="198" height="10" rx="5" fill="rgba(15,23,42,0.08)" />

        <g transform="translate(276, 224)">
          <path d="M0 70H222" stroke="rgba(15,23,42,0.12)" strokeWidth="2" strokeLinecap="round" />
          {[28, 46, 22, 60, 36].map((h, idx) => (
            <rect
              key={idx}
              x={idx * 38}
              y={70 - h}
              width="24"
              height={h}
              rx="7"
              fill={idx % 2 === 0 ? theme.accent : theme.accent2}
              opacity="0.78"
            />
          ))}
        </g>

        <path
          d="M266 300 C 300 286, 320 312, 354 298 C 386 284, 410 310, 442 296"
          fill="none"
          stroke={theme.accent2}
          strokeOpacity="0.48"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      <circle cx="504" cy="82" r="7" fill="rgba(15,23,42,0.16)" />
      <circle cx="524" cy="102" r="5" fill="rgba(15,23,42,0.14)" />
      <circle cx="92" cy="332" r="6" fill={theme.accent} opacity="0.78" />
    </svg>
  );

  const MiniDashboardArt = () => (
    <svg width="100%" height="100%" viewBox="0 0 560 420" style={{ maxWidth: 560 }}>
      <defs>
        <linearGradient id="miniG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={theme.accent} stopOpacity="0.16" />
          <stop offset="1" stopColor={theme.accent2} stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect x="20" y="40" width="520" height="330" rx="28" fill="url(#miniG)" />
      <rect x="90" y="95" width="380" height="220" rx="18" fill="#fff" stroke="rgba(15,23,42,0.10)" />
      <rect x="115" y="120" width="330" height="16" rx="8" fill="rgba(15,23,42,0.08)" />
      <rect x="115" y="148" width="210" height="12" rx="6" fill="rgba(15,23,42,0.08)" />
      <rect x="115" y="170" width="290" height="12" rx="6" fill="rgba(15,23,42,0.08)" />
      <path
        d="M140 280V220h22v60h-22Zm45 0V205h22v75h-22Zm45 0V240h22v40h-22Zm45 0V190h22v90h-22Zm45 0V230h22v50h-22Z"
        fill={theme.accent}
        opacity="0.74"
      />
      <circle cx="70" cy="75" r="10" fill={theme.accent2} opacity="0.9" />
      <circle cx="500" cy="75" r="7" fill="rgba(15,23,42,0.16)" />
    </svg>
  );

  const services = [
    { icon: "automation", title: "AI Automation", desc: "Automate ops, sales, reporting, and support with reliable n8n / Zapier / Make workflows." },
    { icon: "web", title: "Web and Mobile Full Stack", desc: "Clean UI, strong architecture, and fast performance for dashboards, portals, and SaaS products." },
    { icon: "api", title: "Integrations and APIs", desc: "Connect CRM, payments, analytics, and internal systems with secure, scalable APIs." },
    { icon: "predict", title: "Predictive Analytics", desc: "Turn data into decisions with forecasting, anomaly detection, and KPI insights." },
    { icon: "data", title: "Data Engineering", desc: "Pipelines, dashboards, and data foundations that are easy to maintain and scale." },
    { icon: "rpa", title: "RPA and Process Automation", desc: "Streamline repetitive workflows and reduce manual work across your business." },
  ];

  const Bullet = ({ children }) => (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <span
        style={{
          marginTop: 3,
          width: 18,
          height: 18,
          borderRadius: 999,
          background: "rgba(255,255,255,0.75)",
          border: `1px solid ${theme.accentRing}`,
          display: "grid",
          placeItems: "center",
          flex: "0 0 auto",
          boxShadow: "0 10px 20px rgba(2,6,23,0.06)",
        }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
          <path d="M20 7L10 17l-4-4" stroke={theme.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div style={{ color: theme.muted, fontSize: 14, lineHeight: 1.8 }}>{children}</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, color: theme.text }}>
      <style>{`
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        body {
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Inter, Roboto, Arial, sans-serif;
          color: ${theme.text};
          background: ${theme.bg};
          text-rendering: geometricPrecision;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .nw-btn {
          transition: transform 160ms ease, box-shadow 160ms ease, filter 160ms ease;
          will-change: transform;
        }
        .nw-btn:hover { transform: translateY(-1px); filter: saturate(1.02); }

        .nw-card {
          transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;
          will-change: transform;
        }
        .nw-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 22px 70px rgba(2,6,23,0.12);
          border-color: rgba(15, 23, 42, 0.14);
        }

        .nw-navLink { position: relative; }
        .nw-navLink::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, ${theme.accent}, ${theme.accent2});
          transition: width 180ms ease;
          border-radius: 999px;
        }
        .nw-navLink:hover::after { width: 100%; }

        @media (max-width: 980px) {
          .heroGrid { grid-template-columns: 1fr !important; }
          .heroRight { justify-content: flex-start !important; }
          .navLinks { display: none !important; }
          .contactGrid { grid-template-columns: 1fr !important; }
        }

        @media (prefers-reduced-motion: reduce) {
          .nw-btn, .nw-card, .nw-navLink::after { transition: none !important; }
          .nw-btn:hover, .nw-card:hover { transform: none !important; }
        }
      `}</style>

      {/* Top Nav */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(246,251,247,0.78)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: `1px solid ${theme.line}`,
        }}
      >
        <Container style={{ padding: "14px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <a href="#top" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", color: theme.text }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.9)",
                  border: `1px solid ${theme.line}`,
                  boxShadow: "0 12px 30px rgba(2,6,23,0.06)",
                  display: "grid",
                  placeItems: "center",
                  overflow: "hidden",
                }}
              >
                <img src={logo} alt="Nexlify Work" style={{ width: 36, height: 36, objectFit: "contain" }} />
              </div>
              <div style={{ fontWeight: 950, letterSpacing: "-0.3px", fontSize: 16 }}>Nexlify Work</div>
            </a>

            <div className="navLinks" style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 14 }}>
              <a className="nw-navLink" href="#about" style={{ color: theme.text, textDecoration: "none", opacity: 0.9 }}>About Us</a>
              <a className="nw-navLink" href="#services" style={{ color: theme.text, textDecoration: "none", opacity: 0.9 }}>Services</a>
              <a className="nw-navLink" href="#cases" style={{ color: theme.text, textDecoration: "none", opacity: 0.9 }}>Case Studies</a>
              <a className="nw-navLink" href="#blog" style={{ color: theme.text, textDecoration: "none", opacity: 0.9 }}>Blogs</a>
              <a className="nw-navLink" href="#careers" style={{ color: theme.text, textDecoration: "none", opacity: 0.9 }}>Careers</a>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Btn href={whatsappLink} target="_blank" rel="noreferrer" variant="ghost">
                WhatsApp
              </Btn>
              <Btn href="#contact" variant="primary" style={{ padding: "14px 22px", borderRadius: 16 }}>
                Contact Us
              </Btn>
            </div>
          </div>
        </Container>
      </div>

      {/* Hero */}
      <div
        id="top"
        style={{
          background: `
            radial-gradient(980px 540px at 12% 20%, rgba(34,197,94,0.18), transparent 62%),
            radial-gradient(900px 520px at 88% 18%, rgba(16,185,129,0.14), transparent 62%),
            linear-gradient(180deg, rgba(34,197,94,0.08), rgba(246,251,247,0))
          `,
          borderBottom: `1px solid ${theme.line}`,
        }}
      >
        <Container style={{ padding: "74px 20px 40px" }}>
          <div className="heroGrid" style={{ display: "grid", gridTemplateColumns: "1.08fr 0.92fr", gap: 34, alignItems: "center" }}>
            <div>
              <Pill>Automation-first Studio • AI • Integrations</Pill>

              <h1 style={{ margin: "16px 0 0", fontSize: 64, lineHeight: 1.02, letterSpacing: "-1.4px", fontWeight: 980 }}>
                Work that works.
              </h1>

              <div style={{ width: 120, height: 5, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`, borderRadius: 999, marginTop: 16 }} />

              <p style={{ marginTop: 14, fontSize: 17, lineHeight: 1.95, color: theme.muted, maxWidth: 740 }}>
                Nexlify Work helps businesses build reliable web apps, automation workflows, and integrations that are fast, secure, and maintainable.
              </p>

              <div style={{ marginTop: 16, display: "grid", gap: 10, maxWidth: 640 }}>
                <Bullet>Automations that reduce manual work and keep your operations consistent.</Bullet>
                <Bullet>Clean dashboards and portals built for performance and long-term maintainability.</Bullet>
                <Bullet>Stable integrations (CRM, payments, analytics) with secure APIs.</Bullet>
              </div>

              <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Btn href="#cases" variant="primary" style={{ padding: "16px 24px", borderRadius: 18 }}>
                  View Case Studies
                </Btn>
                <Btn href="#services" variant="ghost" style={{ padding: "16px 18px", borderRadius: 18 }}>
                  Explore Services
                </Btn>
              </div>

              <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["Fast delivery", "Secure by default", "Maintainable systems"].map((x) => (
                  <span
                    key={x}
                    style={{
                      padding: "10px 12px",
                      borderRadius: 999,
                      border: `1px solid ${theme.line}`,
                      background: "rgba(255,255,255,0.65)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                      fontSize: 12,
                      fontWeight: 900,
                      color: theme.text,
                      boxShadow: "0 14px 30px rgba(2,6,23,0.04)",
                    }}
                  >
                    {x}
                  </span>
                ))}
              </div>
            </div>

            <div className="heroRight" style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative" }}>
                <HeroArtAIData />
                <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                  <div style={{ position: "absolute", top: 44, right: 30, width: 10, height: 10, borderRadius: 999, background: "rgba(15,23,42,0.16)" }} />
                  <div style={{ position: "absolute", bottom: 46, left: 34, width: 12, height: 12, borderRadius: 999, background: theme.accent, opacity: 0.28 }} />
                  <div style={{ position: "absolute", top: 142, left: 10, width: 8, height: 8, borderRadius: 999, background: theme.accent2, opacity: 0.20 }} />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Services */}
      <Container style={{ padding: "56px 20px" }}>
        <div id="services" />
        <SectionTitle title="Our Services" subtitle="Everything you need to build, automate, and scale without the fluff." />

        <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
          {services.map((s) => (
            <Card key={s.title} style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 18,
                    background: "rgba(34,197,94,0.10)",
                    border: "1px solid rgba(34,197,94,0.18)",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Icon type={s.icon} />
                </div>
              </div>

              <div style={{ marginTop: 14, fontSize: 20, fontWeight: 950, letterSpacing: "-0.3px" }}>{s.title}</div>
              <div style={{ width: 62, height: 3, borderRadius: 999, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`, marginTop: 10 }} />
              <div style={{ marginTop: 12, color: theme.muted, lineHeight: 1.8, fontSize: 14 }}>{s.desc}</div>
            </Card>
          ))}
        </div>
      </Container>

      {/* About */}
      <div
        id="about"
        style={{
          marginTop: 10,
          background: "linear-gradient(135deg, rgba(34,197,94,0.14), rgba(16,185,129,0.06))",
          borderTop: `1px solid ${theme.line}`,
          borderBottom: `1px solid ${theme.line}`,
        }}
      >
        <Container style={{ padding: "56px 20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 26, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 36, fontWeight: 980, letterSpacing: "-0.7px" }}>Who we are</div>
              <div style={{ width: 70, height: 4, borderRadius: 999, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`, marginTop: 12 }} />

              <p style={{ marginTop: 14, color: theme.muted, lineHeight: 1.9, fontSize: 15, maxWidth: 860 }}>
                Nexlify Work is an automation-first software studio. We build web apps and integrations that reduce manual work,
                improve visibility, and help teams move faster with clean code and clear communication.
              </p>

              <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["Automation-first delivery", "Full-stack builds", "Secure integrations", "Fast iteration and support"].map((x) => (
                  <span
                    key={x}
                    style={{
                      background: "rgba(255,255,255,0.72)",
                      border: `1px solid ${theme.line}`,
                      padding: "10px 12px",
                      borderRadius: 14,
                      fontSize: 13,
                      fontWeight: 900,
                      boxShadow: "0 14px 34px rgba(2,6,23,0.05)",
                      backdropFilter: "blur(10px)",
                      WebkitBackdropFilter: "blur(10px)",
                    }}
                  >
                    {x}
                  </span>
                ))}
              </div>
            </div>

            <Card hover={false} style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
              <div style={{ fontWeight: 950, fontSize: 16 }}>Quick facts (edit later)</div>
              <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { k: "Delivery", v: "Fast and reliable" },
                  { k: "Focus", v: "Web and Automation" },
                  { k: "Region", v: "Pakistan • Remote" },
                  { k: "Support", v: "Clear and responsive" },
                ].map((m) => (
                  <div
                    key={m.k}
                    style={{
                      border: `1px solid ${theme.line}`,
                      borderRadius: 16,
                      padding: 12,
                      background: "rgba(255,255,255,0.84)",
                      boxShadow: "0 14px 34px rgba(2,6,23,0.05)",
                    }}
                  >
                    <div style={{ fontSize: 12, color: theme.muted }}>{m.k}</div>
                    <div style={{ marginTop: 6, fontWeight: 950 }}>{m.v}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </div>

      {/* Case Studies */}
      <Container style={{ padding: "60px 20px" }}>
        <div id="cases" />
        <SectionTitle
          title="Case Studies"
          subtitle="Show real outcomes here. For now, these are placeholders. We’ll replace them with your real projects next."
        />

        <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
          {[1, 2, 3].map((i) => (
            <Card key={i} style={{ padding: 24 }}>
              <div style={{ fontSize: 12, color: theme.muted, fontWeight: 900 }}>Case Study #{i}</div>
              <div style={{ marginTop: 10, fontSize: 20, fontWeight: 980 }}>Project Title</div>
              <div style={{ marginTop: 10, color: theme.muted, lineHeight: 1.8, fontSize: 14 }}>
                One-liner about what you built + the result (example: reduced manual reporting time by 70% with automation).
              </div>

              <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {["Automation", "Web App", "Integrations"].map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "8px 10px",
                      borderRadius: 999,
                      background: theme.accentSoft,
                      border: "1px solid rgba(34,197,94,0.22)",
                      fontSize: 12,
                      fontWeight: 900,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>

      {/* Testimonials */}
      <div style={{ background: "rgba(255,255,255,0.82)", borderTop: `1px solid ${theme.line}`, borderBottom: `1px solid ${theme.line}` }}>
        <Container style={{ padding: "60px 20px" }}>
          <SectionTitle title="Testimonials" subtitle="Placeholders for now. Replace with real client reviews when ready." align="center" />

          <div style={{ marginTop: 24, display: "flex", justifyContent: "center" }}>
            <Card hover={false} style={{ maxWidth: 900, width: "100%", textAlign: "center", padding: 28, background: "rgba(255,255,255,0.88)" }}>
              <div style={{ fontSize: 16, lineHeight: 1.95, color: theme.muted }}>“{testimonials[tIndex].quote}”</div>
              <div style={{ marginTop: 18, fontWeight: 980, fontSize: 16 }}>{testimonials[tIndex].name}</div>
              <div style={{ marginTop: 6, color: theme.muted, fontSize: 13 }}>{testimonials[tIndex].role}</div>

              <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 8 }}>
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setTIndex(idx)}
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      border: `1px solid ${theme.line}`,
                      background: idx === tIndex ? theme.accent : "white",
                      cursor: "pointer",
                      padding: 0,
                    }}
                    aria-label={`testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </Card>
          </div>
        </Container>
      </div>

      {/* Blog */}
      <div id="blog" style={{ background: "white", borderTop: `1px solid ${theme.line}` }}>
        <Container style={{ padding: "60px 20px" }}>
          <SectionTitle title="Blogs" subtitle="We’ll add your first 3 blog cards here, or remove this section if you don’t want blogs." />

          <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
            {[1, 2, 3].map((i) => (
              <Card key={i} style={{ padding: 24 }}>
                <div style={{ fontSize: 12, color: theme.muted, fontWeight: 900 }}>Blog #{i}</div>
                <div style={{ marginTop: 10, fontSize: 20, fontWeight: 980 }}>Blog Title</div>
                <div style={{ marginTop: 10, color: theme.muted, lineHeight: 1.8, fontSize: 14 }}>
                  Short summary. Later we can connect this to a real blog page.
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </div>

      {/* Careers */}
      <Container style={{ padding: "60px 20px" }}>
        <div id="careers" />
        <SectionTitle title="Join Nexlify Work" subtitle="If you don’t see a relevant position, send your resume. We’ll reach out." />

        <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
          {[
            { title: "Automation Engineer (n8n)", exp: "Experience: 1+ Year (placeholder)" },
            { title: "Full Stack Engineer", exp: "Experience: 2+ Years (placeholder)" },
          ].map((job) => (
            <Card key={job.title} style={{ padding: 24 }}>
              <div style={{ fontSize: 22, fontWeight: 980 }}>{job.title}</div>
              <div style={{ width: 60, height: 3, borderRadius: 999, background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})`, marginTop: 10 }} />
              <div style={{ marginTop: 12, color: theme.muted, fontWeight: 800 }}>{job.exp}</div>

              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Career Inquiry - Nexlify Work")}`}
                className="nw-btn"
                style={{
                  display: "inline-flex",
                  marginTop: 16,
                  background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                  color: "white",
                  padding: "12px 16px",
                  borderRadius: 14,
                  textDecoration: "none",
                  fontWeight: 950,
                  width: "fit-content",
                  boxShadow: "0 18px 34px rgba(34,197,94,0.22)",
                }}
              >
                Apply Now
              </a>
            </Card>
          ))}
        </div>
      </Container>

      {/* Contact */}
      <div id="contact" style={{ background: theme.bg }}>
        <Container style={{ padding: "60px 20px 70px" }}>
          <div className="contactGrid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, alignItems: "center" }}>
            <div>
              <SectionTitle title="How can we help you?" subtitle="Get in touch for a consultation." />

              <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ border: `1px solid ${theme.line}`, borderRadius: 18, padding: 14, background: "rgba(255,255,255,0.84)", boxShadow: "0 14px 30px rgba(2,6,23,0.05)" }}>
                    <div style={{ fontSize: 12, color: theme.muted }}>Email</div>
                    <a href={`mailto:${email}`} style={{ marginTop: 6, display: "inline-block", fontWeight: 980, color: theme.text, textDecoration: "none" }}>
                      {email}
                    </a>
                  </div>

                  <div style={{ border: `1px solid ${theme.line}`, borderRadius: 18, padding: 14, background: "rgba(255,255,255,0.84)", boxShadow: "0 14px 30px rgba(2,6,23,0.05)" }}>
                    <div style={{ fontSize: 12, color: theme.muted }}>WhatsApp</div>
                    <a href={whatsappLink} target="_blank" rel="noreferrer" style={{ marginTop: 6, display: "inline-block", fontWeight: 980, color: theme.text, textDecoration: "none" }}>
                      {whatsappDisplay}
                    </a>
                  </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12, marginTop: 8 }}>
                  <input type="hidden" name="_subject" value="New message from Nexlify Work website" />

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <input
                      required
                      name="name"
                      placeholder="Name"
                      style={{
                        padding: "14px 14px",
                        borderRadius: 16,
                        border: `1px solid ${theme.line}`,
                        background: "rgba(255,255,255,0.9)",
                        color: theme.text,
                        outline: "none",
                        fontSize: 14,
                        boxShadow: "0 12px 26px rgba(2,6,23,0.04)",
                      }}
                    />
                    <input
                      required
                      name="subject"
                      placeholder="Subject"
                      style={{
                        padding: "14px 14px",
                        borderRadius: 16,
                        border: `1px solid ${theme.line}`,
                        background: "rgba(255,255,255,0.9)",
                        color: theme.text,
                        outline: "none",
                        fontSize: 14,
                        boxShadow: "0 12px 26px rgba(2,6,23,0.04)",
                      }}
                    />
                  </div>

                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Email"
                    style={{
                      padding: "14px 14px",
                      borderRadius: 16,
                      border: `1px solid ${theme.line}`,
                      background: "rgba(255,255,255,0.9)",
                      color: theme.text,
                      outline: "none",
                      fontSize: 14,
                      boxShadow: "0 12px 26px rgba(2,6,23,0.04)",
                    }}
                  />

                  <textarea
                    required
                    name="message"
                    placeholder="Description"
                    rows={6}
                    style={{
                      padding: "14px 14px",
                      borderRadius: 16,
                      border: `1px solid ${theme.line}`,
                      background: "rgba(255,255,255,0.9)",
                      color: theme.text,
                      outline: "none",
                      resize: "vertical",
                      fontSize: 14,
                      lineHeight: 1.7,
                      boxShadow: "0 12px 26px rgba(2,6,23,0.04)",
                    }}
                  />

                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="nw-btn"
                      style={{
                        background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent2})`,
                        color: "white",
                        padding: "14px 18px",
                        borderRadius: 16,
                        border: "none",
                        fontWeight: 980,
                        cursor: status === "sending" ? "not-allowed" : "pointer",
                        boxShadow: "0 18px 34px rgba(34,197,94,0.22)",
                      }}
                    >
                      {status === "sending" ? "Sending..." : "Submit"}
                    </button>

                    <Btn href={whatsappLink} target="_blank" rel="noreferrer" variant="ghost">
                      Chat on WhatsApp
                    </Btn>
                  </div>

                  {status !== "idle" && (
                    <div style={{ padding: "12px 14px", borderRadius: 16, border: `1px solid ${theme.line}`, background: "rgba(255,255,255,0.9)", color: theme.text, fontWeight: 900, fontSize: 13 }}>
                      {status === "success" ? "✅ " : status === "error" ? "❌ " : ""}
                      {statusMsg}
                    </div>
                  )}
                </form>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ width: "100%", maxWidth: 520, borderRadius: 26, background: "rgba(255,255,255,0.9)", border: `1px solid ${theme.line}`, boxShadow: theme.shadow, padding: 22 }}>
                <div style={{ fontWeight: 980, fontSize: 16 }}>Quick response. Clear plan.</div>
                <div style={{ marginTop: 8, color: theme.muted, lineHeight: 1.8 }}>
                  We’ll reply with scope, timeline, and a simple next step.
                </div>
                <div style={{ marginTop: 18, borderRadius: 20, background: "linear-gradient(135deg, rgba(34,197,94,0.16), rgba(16,185,129,0.06))", padding: 18 }}>
                  <MiniDashboardArt />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Footer */}
      <div
        style={{
          background: `radial-gradient(900px 500px at 15% 15%, rgba(34,197,94,0.14), transparent 55%),
                       radial-gradient(900px 500px at 85% 25%, rgba(16,185,129,0.10), transparent 60%),
                       ${theme.darkFooter}`,
          color: "rgba(255,255,255,0.88)",
          borderTop: "1px solid rgba(255,255,255,0.10)",
        }}
      >
        <div style={{ height: 4, background: `linear-gradient(90deg, rgba(34,197,94,0), ${theme.accent}, rgba(16,185,129,0))` }} />

        <Container style={{ padding: "64px 20px 42px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 26, alignItems: "start" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 54, height: 54, borderRadius: 18, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(34,197,94,0.22)", display: "grid", placeItems: "center", overflow: "hidden", boxShadow: "0 16px 40px rgba(0,0,0,0.22)" }}>
                  <img src={logo} alt="Nexlify Work" style={{ width: 40, height: 40, objectFit: "contain" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 980, fontSize: 18, color: "white", letterSpacing: "-0.2px" }}>Nexlify Work</div>
                  <div style={{ marginTop: 3, fontSize: 12, color: "rgba(255,255,255,0.65)" }}>Build • Automate • Scale</div>
                </div>
              </div>

              <div style={{ marginTop: 14, color: "rgba(255,255,255,0.72)", lineHeight: 1.9, fontSize: 14, maxWidth: 420 }}>
                We build web apps, automation workflows, and integrations that help teams move faster with clean, maintainable code.
              </div>

              <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <SocialIcon href={linkedinUrl} label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M6.5 9.5V18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path d="M6.5 6.5H6.51" stroke="white" strokeWidth="3" strokeLinecap="round" />
                    <path d="M10 18V12.8C10 10.9 11.1 9.8 12.8 9.8C14.5 9.8 15.3 11 15.3 12.8V18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    <path d="M15.3 13.1C15.3 11.2 16.5 9.8 18.4 9.8C20.3 9.8 21 11.2 21 13.2V18" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </SocialIcon>

                <SocialIcon href={whatsappLink} label="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M20 11.5a8.5 8.5 0 0 1-12.8 7.4L4 20l1.2-3.1A8.5 8.5 0 1 1 20 11.5Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M9.3 9.3c.3-.5.6-.5.9-.4l.7.3c.2.1.3.2.4.4.1.2.1.5 0 .7l-.2.5c-.1.2 0 .4.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.2.6.1l.5-.2c.2-.1.5-.1.7 0 .2.1.3.2.4.4l.3.7c.1.3.1.6-.4.9-.7.4-1.6.5-2.8 0-1.6-.7-3.3-2.4-4-4-.5-1.2-.4-2.1 0-2.8Z" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </SocialIcon>

                <SocialIcon href={`mailto:${email}`} label="Email">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M5 7h14v10H5V7Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M6 8l6 5 6-5" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                </SocialIcon>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 980, color: "white", marginBottom: 12, fontSize: 14 }}>Quick Links</div>
              {[
                { t: "Home", h: "#top" },
                { t: "About", h: "#about" },
                { t: "Services", h: "#services" },
                { t: "Case Studies", h: "#cases" },
                { t: "Careers", h: "#careers" },
                { t: "Contact", h: "#contact" },
              ].map((l) => (
                <a key={l.t} href={l.h} style={{ display: "block", color: "rgba(255,255,255,0.74)", textDecoration: "none", padding: "8px 0", fontSize: 13 }}>
                  {l.t}
                </a>
              ))}
            </div>

            <div>
              <div style={{ fontWeight: 980, color: "white", marginBottom: 12, fontSize: 14 }}>Services</div>
              {["AI Automation", "Custom Web Apps", "Integrations and APIs", "Data Engineering", "RPA"].map((s) => (
                <div key={s} style={{ padding: "8px 0", fontSize: 13, color: "rgba(255,255,255,0.74)" }}>
                  {s}
                </div>
              ))}
            </div>

            <div>
              <div style={{ fontWeight: 980, color: "white", marginBottom: 12, fontSize: 14 }}>Contact</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.74)", padding: "8px 0" }}>Pakistan • Remote</div>

              <a href={`mailto:${email}`} style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,0.88)", textDecoration: "none", padding: "8px 0" }}>
                {email}
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,0.88)", textDecoration: "none", padding: "8px 0" }}>
                {whatsappDisplay}
              </a>

              <div style={{ marginTop: 14, padding: 14, borderRadius: 18, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.06)" }}>
                <div style={{ fontWeight: 980, color: "white", fontSize: 13 }}>Want a quick quote?</div>
                <div style={{ marginTop: 6, color: "rgba(255,255,255,0.72)", fontSize: 12, lineHeight: 1.7 }}>
                  Message us on WhatsApp and we’ll reply with next steps.
                </div>
                <Btn href={whatsappLink} target="_blank" rel="noreferrer" variant="primary" style={{ marginTop: 12, width: "100%", borderRadius: 16 }}>
                  Chat on WhatsApp
                </Btn>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 34, borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 18, display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", fontSize: 12, color: "rgba(255,255,255,0.62)" }}>
            <div>Privacy Policy</div>
            <div>© {new Date().getFullYear()} Nexlify Work. All rights reserved.</div>
          </div>
        </Container>
      </div>
    </div>
  );
}
