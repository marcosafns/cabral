"use client";

import { useEffect } from "react";
import { ChevronDown, Users, BookOpen, Star, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "1.200+", label: "Alunos" },
  { icon: BookOpen, value: "60+", label: "Professores" },
  { icon: Star, value: "30+", label: "Anos de história" },
  { icon: Award, value: "Top 10", label: "Escolas de Bauru" },
];

export default function Hero() {
  useEffect(() => {
    setTimeout(() => {
      document.querySelectorAll<HTMLElement>("#hero .reveal").forEach((el, i) => {
        setTimeout(() => el.classList.add("visible"), i * 120);
      });
    }, 100);
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "100px 24px 80px",
      }}
    >
      {/* Decorative blobs */}
      <div style={{ position: "absolute", top: -120, left: -120, width: 500, height: 500, borderRadius: "50%", background: "rgba(29,78,216,0.05)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, right: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(29,78,216,0.04)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 760, width: "100%", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>

        {/* Badge */}
        <div
          className="reveal"
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "#eff6ff", border: "1px solid #bfdbfe",
            borderRadius: 999, padding: "7px 16px", marginBottom: 28,
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#1d4ed8", display: "inline-block" }} />
          <span style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, fontWeight: 600, color: "#1d4ed8", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Programa de Ensino Integral · Bauru/SP
          </span>
        </div>

        {/* Heading */}
        <h1
          className="reveal"
          style={{
            fontFamily: "var(--font-merriweather, serif)",
            fontSize: "clamp(2.4rem, 6vw, 4rem)",
            fontWeight: 900,
            lineHeight: 1.15,
            color: "#0f172a",
            marginBottom: 20,
          }}
        >
          PEI Prof.{" "}
          <span style={{ color: "#1d4ed8" }}>Christino Cabral</span>
        </h1>

        {/* Subtitle */}
        <p
          className="reveal"
          style={{
            fontFamily: "var(--font-inter, sans-serif)",
            fontSize: 18, lineHeight: 1.75,
            color: "#475569",
            maxWidth: 540, margin: "0 auto 10px",
          }}
        >
          Formando cidadãos plenos com excelência acadêmica, desenvolvimento humano integral e olhar para o futuro.
        </p>
        <p
          className="reveal"
          style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 13, color: "#94a3b8", marginBottom: 36 }}
        >
          Ensino Fundamental e Médio · Período Integral
        </p>

        {/* CTAs */}
        <div className="reveal" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 64 }}>
          <button
            onClick={() => go("historia")}
            style={{
              background: "#1d4ed8", color: "#fff", border: "none", cursor: "pointer",
              fontFamily: "var(--font-inter, sans-serif)", fontWeight: 600, fontSize: 15,
              padding: "13px 28px", borderRadius: 10,
              boxShadow: "0 4px 14px rgba(29,78,216,0.3)", transition: "opacity 0.2s",
            }}
          >
            Conheça a Escola
          </button>
          <button
            onClick={() => go("contato")}
            style={{
              background: "#fff", color: "#1d4ed8",
              border: "2px solid #e2e8f0", cursor: "pointer",
              fontFamily: "var(--font-inter, sans-serif)", fontWeight: 600, fontSize: 15,
              padding: "13px 28px", borderRadius: 10, transition: "border-color 0.2s",
            }}
          >
            Fale Conosco
          </button>
        </div>

        {/* Stats */}
        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: 14,
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: "#fff", border: "1px solid #e2e8f0",
                borderRadius: 14, padding: "20px 16px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
              }}
            >
              <s.icon size={20} color="#1d4ed8" style={{ margin: "0 auto 10px", display: "block" }} />
              <p style={{ fontFamily: "var(--font-merriweather, serif)", fontWeight: 700, fontSize: 22, color: "#0f172a", margin: "0 0 4px" }}>
                {s.value}
              </p>
              <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, color: "#94a3b8", margin: 0 }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)",
          color: "#cbd5e1", animation: "bounce 2s ease-in-out infinite",
        }}
      >
        <ChevronDown size={22} />
      </div>

      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(6px); }
        }
      `}</style>
    </section>
  );
}