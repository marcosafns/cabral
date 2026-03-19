"use client";

import { useEffect, useRef } from "react";
import { MapPin, Phone, Mail, Clock, ExternalLink, MessageSquare } from "lucide-react";

const infos = [
  {
    icon: MapPin,
    label: "Endereço",
    value: "R. Gerson França, 19165\nCentro, Bauru – SP",
    link: "https://maps.google.com/?q=R.+Gerson+França+19165+Bauru+SP",
    linkLabel: "Ver no Maps",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(14) 3234-0000",
    link: "tel:+551432340000",
    linkLabel: "Ligar agora",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "e000000a@educacao.sp.gov.br",
    link: "mailto:e000000a@educacao.sp.gov.br",
    linkLabel: "Enviar e-mail",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Seg a Sex: 7h30 – 17h00\nSábado: Fechado",
    link: null,
    linkLabel: null,
  },
];

const infoCardStyle = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 16,
  padding: 20,
  display: "flex",
  gap: 16,
  alignItems: "flex-start" as const,
  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
};

const iconBoxStyle = {
  width: 40,
  height: 40,
  borderRadius: 10,
  background: "#eff6ff",
  display: "flex",
  alignItems: "center" as const,
  justifyContent: "center" as const,
  flexShrink: 0,
};

const ctaLinkStyle = {
  display: "inline-flex",
  alignItems: "center" as const,
  gap: 8,
  background: "#fff",
  color: "#1d4ed8",
  textDecoration: "none",
  fontWeight: 700,
  fontSize: 14,
  padding: "10px 20px",
  borderRadius: 10,
  fontFamily: "var(--font-inter, sans-serif)",
};

const externalLinkStyle = {
  display: "inline-flex",
  alignItems: "center" as const,
  gap: 4,
  color: "#1d4ed8",
  fontSize: 12,
  fontWeight: 600,
  marginTop: 6,
  textDecoration: "none",
  fontFamily: "var(--font-inter, sans-serif)",
};

const mapFooterLinkStyle = {
  fontFamily: "var(--font-inter, sans-serif)",
  fontSize: 12,
  fontWeight: 600,
  color: "#1d4ed8",
  textDecoration: "none",
  display: "flex",
  alignItems: "center" as const,
  gap: 4,
};

export default function Contato() {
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
    <section id="contato" ref={ref} style={{ background: "#fff", padding: "100px 24px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#1d4ed8", marginBottom: 12 }}>
            Venha nos Visitar
          </p>
          <h2 style={{ fontFamily: "var(--font-merriweather, serif)", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 900, color: "#0f172a", marginBottom: 16 }}>
            Localização e Contato
          </h2>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 16, color: "#475569", maxWidth: 500, margin: "0 auto", lineHeight: 1.7 }}>
            Estamos no coração de Bauru. Venha nos conhecer ou entre em contato para mais informações.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }} className="contato-grid">

          {/* Coluna esquerda */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {infos.map((info, i) => (
              <div key={info.label} className="reveal" style={{ ...infoCardStyle, transitionDelay: `${i * 80}ms` }}>
                <div style={iconBoxStyle}>
                  <info.icon size={18} color="#1d4ed8" />
                </div>
                <div>
                  <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", marginBottom: 4 }}>
                    {info.label}
                  </p>
                  <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, color: "#334155", lineHeight: 1.6, whiteSpace: "pre-line" }}>
                    {info.value}
                  </p>
                  {info.link && (
                    <a href={info.link} target="_blank" rel="noopener noreferrer" style={externalLinkStyle}>
                      {info.linkLabel}
                      <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* CTA */}
            <div className="reveal" style={{ borderRadius: 16, padding: 24, background: "#1d4ed8", transitionDelay: "320ms" }}>
              <MessageSquare size={22} color="#fff" style={{ marginBottom: 12 }} />
              <h3 style={{ fontFamily: "var(--font-merriweather, serif)", color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>
                Quer matricular seu filho?
              </h3>
              <p style={{ fontFamily: "var(--font-inter, sans-serif)", color: "rgba(255,255,255,0.75)", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
                Entre em contato ou visite a secretaria para saber sobre vagas disponíveis.
              </p>
              <a href="tel:+551432340000" style={ctaLinkStyle}>
                <Phone size={14} />
                Ligar para a escola
              </a>
            </div>
          </div>

          {/* Mapa */}
          <div className="reveal" style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #e2e8f0", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", transitionDelay: "160ms" }}>
            <div style={{ height: 480 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3692.5!2d-49.0608!3d-22.3180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bf5f72b7f9b52f%3A0x0!2sR.+Gerson+Fran%C3%A7a%2C+Centro%2C+Bauru+-+SP!5e0!3m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da escola"
              />
            </div>
            <div style={{ background: "#fff", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #e2e8f0" }}>
              <span style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, color: "#94a3b8", display: "flex", alignItems: "center", gap: 6 }}>
                <MapPin size={12} color="#1d4ed8" />
                R. Gerson França, 19165 – Centro, Bauru/SP
              </span>
              <a href="https://maps.google.com/?q=R.+Gerson+França+19165+Bauru+SP" target="_blank" rel="noopener noreferrer" style={mapFooterLinkStyle}>
                Abrir Maps
                <ExternalLink size={10} />
              </a>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        @media (min-width: 1024px) { .contato-grid { grid-template-columns: 2fr 3fr !important; } }
      `}</style>
    </section>
  );
}