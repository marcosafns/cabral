"use client";

import { useEffect, useRef } from "react";
import { Github, ExternalLink, Code2, Users, GraduationCap } from "lucide-react";

type TipoAutor = "aluno" | "ex-aluno" | "professor";

interface Autor {
  nome: string;
  tipo: TipoAutor;
}

interface Projeto {
  titulo: string;
  descricao: string;
  autores: Autor[];
  tags: string[];
  github: string;
  demo: string | null;
}

const projetos: Projeto[] = [
  {
    titulo: "Sistema de Chamada Digital",
    descricao: "Aplicação web para controle de frequência de alunos em tempo real, desenvolvida com React e Node.js.",
    autores: [
      { nome: "João Silva", tipo: "aluno" },
      { nome: "Prof. Carlos Mendes", tipo: "professor" },
    ],
    tags: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com",
    demo: "https://github.com",
  },
  {
    titulo: "App de Cardápio da Cantina",
    descricao: "Aplicativo mobile que exibe o cardápio semanal da cantina e permite pedidos antecipados.",
    autores: [
      { nome: "Maria Souza", tipo: "ex-aluno" },
      { nome: "Prof. Beatriz Rocha", tipo: "professor" },
    ],
    tags: ["React Native", "Firebase"],
    github: "https://github.com",
    demo: null,
  },
  {
    titulo: "Plataforma de Estudos PEI",
    descricao: "Plataforma de exercícios e simulados alinhados ao currículo do PEI, com correção automática.",
    autores: [
      { nome: "Lucas Ferreira", tipo: "ex-aluno" },
      { nome: "Prof. Carlos Mendes", tipo: "professor" },
    ],
    tags: ["Next.js", "Supabase", "Tailwind"],
    github: "https://github.com",
    demo: "https://github.com",
  },
  {
    titulo: "Gerador de Horários",
    descricao: "Ferramenta que automatiza a montagem da grade de horários da escola evitando conflitos.",
    autores: [
      { nome: "Ana Lima", tipo: "aluno" },
      { nome: "Prof. Beatriz Rocha", tipo: "professor" },
    ],
    tags: ["Python", "Django"],
    github: "https://github.com",
    demo: null,
  },
  {
    titulo: "Monitor de Qualidade do Ar",
    descricao: "Sistema com sensores IoT que monitora a qualidade do ar nas salas de aula em tempo real.",
    autores: [
      { nome: "Pedro Costa", tipo: "aluno" },
      { nome: "Prof. Carlos Mendes", tipo: "professor" },
    ],
    tags: ["Arduino", "Python", "MQTT"],
    github: "https://github.com",
    demo: "https://github.com",
  },
  {
    titulo: "Biblioteca Digital",
    descricao: "Catálogo online do acervo da biblioteca escolar com sistema de reservas e renovação de empréstimos.",
    autores: [
      { nome: "Julia Ramos", tipo: "ex-aluno" },
      { nome: "Prof. Beatriz Rocha", tipo: "professor" },
    ],
    tags: ["Vue.js", "Laravel", "MySQL"],
    github: "https://github.com",
    demo: "https://github.com",
  },
];

const tipoConfig: Record<TipoAutor, { label: string; bg: string; color: string; icon: typeof Users }> = {
  aluno: { label: "Aluno", bg: "#eff6ff", color: "#1d4ed8", icon: Users },
  "ex-aluno": { label: "Ex-aluno", bg: "#f0fdf4", color: "#16a34a", icon: GraduationCap },
  professor: { label: "Professor", bg: "#fefce8", color: "#ca8a04", icon: Code2 },
};

const cardStyle = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 16,
  padding: 24,
  display: "flex",
  flexDirection: "column" as const,
  gap: 16,
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
  cursor: "default",
  transition: "box-shadow 0.2s, transform 0.2s",
};

const tagStyle = {
  fontFamily: "var(--font-inter, sans-serif)",
  fontSize: 11,
  fontWeight: 500,
  color: "#475569",
  background: "#f1f5f9",
  border: "1px solid #e2e8f0",
  borderRadius: 6,
  padding: "3px 10px",
};

const githubBtnStyle = {
  display: "flex",
  alignItems: "center" as const,
  gap: 6,
  fontFamily: "var(--font-inter, sans-serif)",
  fontSize: 13,
  fontWeight: 600,
  color: "#0f172a",
  textDecoration: "none",
  background: "#f1f5f9",
  border: "1px solid #e2e8f0",
  borderRadius: 8,
  padding: "8px 14px",
};

const demoBtnStyle = {
  display: "flex",
  alignItems: "center" as const,
  gap: 6,
  fontFamily: "var(--font-inter, sans-serif)",
  fontSize: 13,
  fontWeight: 600,
  color: "#1d4ed8",
  textDecoration: "none",
  background: "#eff6ff",
  border: "1px solid #bfdbfe",
  borderRadius: 8,
  padding: "8px 14px",
};

export default function Projetos() {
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
    <section id="projetos" ref={ref} style={{ background: "#fff", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1d4ed8", marginBottom: 12 }}>
            Tecnologia e Inovação
          </p>
          <h2 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#0f172a", marginBottom: 16 }}>
            Projetos da Comunidade
          </h2>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 16, color: "#475569", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            Soluções reais criadas em colaboração entre alunos, ex-alunos e professores do PEI Christino Cabral.
          </p>
        </div>

        {/* Legend */}
        <div className="reveal" style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 48 }}>
          {(Object.entries(tipoConfig) as [TipoAutor, typeof tipoConfig[TipoAutor]][]).map(([key, val]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 6, background: val.bg, borderRadius: 999, padding: "6px 14px" }}>
              <val.icon size={13} color={val.color} />
              <span style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, fontWeight: 500, color: val.color }}>
                {val.label}
              </span>
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {projetos.map((p, i) => (
            <div
              key={p.titulo}
              className="reveal"
              style={{ ...cardStyle, transitionDelay: `${i * 80}ms` }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.08)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              {/* Autores */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.autores.map((a) => {
                  const c = tipoConfig[a.tipo];
                  return (
                    <div key={a.nome} style={{ display: "flex", alignItems: "center", gap: 5, background: c.bg, borderRadius: 999, padding: "4px 10px" }}>
                      <c.icon size={11} color={c.color} />
                      <span style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, color: c.color }}>
                        {a.nome}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Titulo e descricao */}
              <div>
                <h3 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: 17, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>
                  {p.titulo}
                </h3>
                <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, color: "#64748b", lineHeight: 1.65 }}>
                  {p.descricao}
                </p>
              </div>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {p.tags.map((tag) => (
                  <span key={tag} style={tagStyle}>{tag}</span>
                ))}
              </div>

              {/* Botoes */}
              <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
                <a href={p.github} target="_blank" rel="noopener noreferrer" style={githubBtnStyle}>
                  <Github size={14} />
                  GitHub
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" style={demoBtnStyle}>
                    <ExternalLink size={14} />
                    Ver demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal" style={{ textAlign: "center", marginTop: 56 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, color: "#64748b", marginBottom: 16 }}>
            Tem um projeto para contribuir?
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-inter, sans-serif)", fontWeight: 600, fontSize: 14, color: "#fff", textDecoration: "none", background: "#0f172a", borderRadius: 10, padding: "12px 24px" }}
          >
            <Github size={16} />
            Contribuir no GitHub
          </a>
        </div>

      </div>

      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
      `}</style>
    </section>
  );
}