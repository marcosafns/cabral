"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Calculator, Globe, FlaskConical, Music, Dumbbell, Code, Palette, Clock, Users } from "lucide-react";

type Aba = "fundamental" | "medio";

const grade = {
  fundamental: {
    label: "Ensino Fundamental",
    subtitle: "6º ao 9º ano",
    disciplinas: [
      { icon: BookOpen, nome: "Língua Portuguesa", carga: "6h/sem", cor: "#3b82f6" },
      { icon: Calculator, nome: "Matemática", carga: "6h/sem", cor: "#10b981" },
      { icon: Globe, nome: "Ciências", carga: "4h/sem", cor: "#14b8a6" },
      { icon: Globe, nome: "História", carga: "3h/sem", cor: "#f97316" },
      { icon: Globe, nome: "Geografia", carga: "3h/sem", cor: "#06b6d4" },
      { icon: Globe, nome: "Inglês", carga: "3h/sem", cor: "#8b5cf6" },
      { icon: Music, nome: "Arte", carga: "2h/sem", cor: "#ec4899" },
      { icon: Dumbbell, nome: "Educação Física", carga: "3h/sem", cor: "#ef4444" },
    ],
    extras: [
      { icon: Code, nome: "Tecnologia e Inovação" },
      { icon: Users, nome: "Protagonismo Juvenil" },
      { icon: Palette, nome: "Projeto de Vida" },
    ],
  },
  medio: {
    label: "Ensino Médio",
    subtitle: "1ª a 3ª série",
    disciplinas: [
      { icon: BookOpen, nome: "Língua Portuguesa", carga: "5h/sem", cor: "#3b82f6" },
      { icon: Calculator, nome: "Matemática", carga: "5h/sem", cor: "#10b981" },
      { icon: FlaskConical, nome: "Física", carga: "3h/sem", cor: "#eab308" },
      { icon: FlaskConical, nome: "Química", carga: "3h/sem", cor: "#a855f7" },
      { icon: FlaskConical, nome: "Biologia", carga: "3h/sem", cor: "#22c55e" },
      { icon: Globe, nome: "História", carga: "2h/sem", cor: "#f97316" },
      { icon: Globe, nome: "Geografia", carga: "2h/sem", cor: "#06b6d4" },
      { icon: Globe, nome: "Inglês", carga: "3h/sem", cor: "#8b5cf6" },
      { icon: BookOpen, nome: "Filosofia e Sociologia", carga: "2h/sem", cor: "#f43f5e" },
      { icon: Calculator, nome: "Redação", carga: "2h/sem", cor: "#6366f1" },
    ],
    extras: [
      { icon: Code, nome: "Preparação para Vestibular" },
      { icon: Users, nome: "Protagonismo Juvenil" },
      { icon: Palette, nome: "Projeto de Vida" },
      { icon: Clock, nome: "Eletivas" },
    ],
  },
};

export default function Grade() {
  const ref = useRef<HTMLElement>(null);
  const [aba, setAba] = useState<Aba>("fundamental");
  const cur = grade[aba];

  // Reveal on section enter
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>(".reveal-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Re-animate cards on tab change
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>(".reveal-card");
    cards.forEach((c) => c.classList.remove("visible"));
    cards.forEach((c, i) => {
      setTimeout(() => c.classList.add("visible"), i * 40);
    });
  }, [aba]);

  return (
    <section id="grade" ref={ref} style={{ background: "#f8fafc", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div className="reveal-section" style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1d4ed8", marginBottom: 12 }}>
            Currículo
          </p>
          <h2 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#0f172a", marginBottom: 16 }}>
            Grade Curricular
          </h2>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 16, color: "#475569", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            Formação completa combinando a Base Nacional Comum Curricular com as atividades do Programa de Ensino Integral.
          </p>
        </div>

        {/* Tabs */}
        <div className="reveal-section" style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
          <div style={{ display: "flex", gap: 4, background: "#e2e8f0", borderRadius: 12, padding: 5 }}>
            {(["fundamental", "medio"] as Aba[]).map((t) => (
              <button
                key={t}
                onClick={() => setAba(t)}
                style={{
                  padding: "10px 24px",
                  borderRadius: 9,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-inter, sans-serif)",
                  fontWeight: 600,
                  fontSize: 14,
                  background: aba === t ? "#fff" : "transparent",
                  color: aba === t ? "#0f172a" : "#64748b",
                  boxShadow: aba === t ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.2s",
                }}
              >
                {grade[t].label}
              </button>
            ))}
          </div>
        </div>

        <p className="reveal-section" style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 13, color: "#94a3b8", textAlign: "center", marginBottom: 36 }}>
          {cur.subtitle} — Período Integral (7h30 às 17h00)
        </p>

        {/* Disciplinas */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 14, marginBottom: 48 }}>
          {cur.disciplinas.map((d, i) => (
            <div
              key={d.nome}
              className="reveal-card"
              style={{
                background: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: 14,
                padding: 18,
                boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                transitionDelay: `${i * 40}ms`,
              }}
            >
              <div style={{ width: 34, height: 34, borderRadius: 9, background: d.cor + "18", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                <d.icon size={16} color={d.cor} />
              </div>
              <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontWeight: 600, color: "#0f172a", fontSize: 13, marginBottom: 4 }}>
                {d.nome}
              </p>
              <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", gap: 4 }}>
                <Clock size={10} />
                {d.carga}
              </p>
            </div>
          ))}
        </div>

        {/* Extras */}
        <div className="reveal-section" style={{ borderTop: "1px solid #e2e8f0", paddingTop: 36 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1d4ed8", textAlign: "center", marginBottom: 20 }}>
            Atividades Complementares PEI
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {cur.extras.map((e) => (
              <div
                key={e.nome}
                style={{ display: "flex", alignItems: "center", gap: 8, background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 999, padding: "9px 18px" }}
              >
                <e.icon size={14} color="#1d4ed8" />
                <span style={{ fontFamily: "var(--font-inter, sans-serif)", color: "#1d4ed8", fontSize: 13, fontWeight: 500 }}>
                  {e.nome}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .reveal-section { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal-section.visible { opacity: 1; transform: translateY(0); }
        .reveal-card { opacity: 0; transform: translateY(16px); transition: opacity 0.4s ease, transform 0.4s ease; }
        .reveal-card.visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </section>
  );
}