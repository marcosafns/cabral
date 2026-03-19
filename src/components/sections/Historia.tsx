"use client";

import { useEffect, useRef } from "react";
import { Milestone, Heart, Lightbulb, Trophy } from "lucide-react";

const timeline = [
  { year: "1992", icon: Milestone, title: "Fundação", desc: "A escola é fundada no centro de Bauru com a missão de oferecer educação pública de qualidade para toda a comunidade." },
  { year: "2005", icon: Heart, title: "Expansão", desc: "Ampliação das instalações e abertura do Ensino Médio, consolidando a escola como referência regional." },
  { year: "2014", icon: Lightbulb, title: "Ensino Integral", desc: "Adesão ao Programa de Ensino Integral (PEI) do Estado de São Paulo, com período integral e projeto de vida." },
  { year: "2024", icon: Trophy, title: "Excelência", desc: "Reconhecida entre as melhores escolas públicas de Bauru pelo IDESP, com alunos aprovados nas principais universidades." },
];

const values = [
  { label: "Excelência", desc: "Compromisso com o mais alto nível de ensino e aprendizagem." },
  { label: "Integridade", desc: "Ética, honestidade e respeito como pilares da convivência." },
  { label: "Inclusão", desc: "Escola para todos, valorizando a diversidade e o potencial de cada aluno." },
  { label: "Inovação", desc: "Metodologias ativas e tecnologia a serviço da educação." },
];

export default function Historia() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>(".reveal");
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

  return (
    <section
      id="historia"
      ref={ref}
      style={{ background: "#f8fafc", padding: "100px 24px" }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 72 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1d4ed8", marginBottom: 12 }}>
            Nossa Trajetória
          </p>
          <h2 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#0f172a", marginBottom: 16 }}>
            História da Escola
          </h2>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 16, color: "#475569", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Mais de três décadas construindo futuros e transformando vidas através da educação pública de excelência.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 80 }}>
          {timeline.map((item, i) => (
            <div
              key={item.year}
              className="reveal"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                flexDirection: i % 2 === 0 ? "row" : "row-reverse",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {/* Card */}
              <div
                style={{
                  flex: 1,
                  background: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: 16,
                  padding: 28,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <p style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: 28, fontWeight: 900, color: "#1d4ed8", marginBottom: 4 }}>
                  {item.year}
                </p>
                <h3 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, color: "#64748b", lineHeight: 1.7 }}>
                  {item.desc}
                </p>
              </div>

              {/* Icon */}
              <div
                style={{
                  width: 48, height: 48, borderRadius: "50%",
                  background: "#1d4ed8", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(29,78,216,0.3)",
                }}
              >
                <item.icon size={20} color="#fff" strokeWidth={2} />
              </div>

              {/* Spacer */}
              <div style={{ flex: 1 }} />
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 36 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1d4ed8", marginBottom: 12 }}>
            O que nos guia
          </p>
          <h3 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: "#0f172a" }}>
            Nossos Valores
          </h3>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {values.map((v, i) => (
            <div
              key={v.label}
              className="reveal"
              style={{
                background: "#fff", border: "1px solid #e2e8f0",
                borderRadius: 14, padding: 24,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <div style={{ width: 32, height: 3, background: "#1d4ed8", borderRadius: 2, marginBottom: 16 }} />
              <h4 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>
                {v.label}
              </h4>
              <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, color: "#64748b", lineHeight: 1.6 }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </section>
  );
}