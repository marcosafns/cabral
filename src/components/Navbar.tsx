"use client";

import { useState, useEffect } from "react";
import { Menu, X, GraduationCap } from "lucide-react";

const links = [
  { label: "Início", href: "hero" },
  { label: "História", href: "historia" },
  { label: "Grade Curricular", href: "grade" },
  { label: "Galeria", href: "galeria" },
  { label: "Contato", href: "contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #e2e8f0" : "none",
        transition: "all 0.3s ease",
        padding: scrolled ? "12px 0" : "20px 0",
      }}
    >
      <nav
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => go("hero")}
          style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer" }}
        >
          <div
            style={{
              width: 40, height: 40, borderRadius: 12,
              background: "#1d4ed8",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <GraduationCap size={20} color="#fff" strokeWidth={2.5} />
          </div>
          <div style={{ textAlign: "left" }}>
            <p style={{ fontFamily: "var(--font-merriweather, serif)", fontWeight: 700, color: "#0f172a", fontSize: 15, margin: 0 }}>PEI</p>
            <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 10, color: "#1d4ed8", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", margin: 0 }}>
              Christino Cabral
            </p>
          </div>
        </button>

        {/* Desktop links */}
        <ul style={{ display: "flex", gap: 4, listStyle: "none", margin: 0, padding: 0 }} className="nav-desktop">
          {links.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  padding: "8px 14px", borderRadius: 8,
                  fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, fontWeight: 500,
                  color: active === l.href ? "#1d4ed8" : "#475569",
                  borderBottom: active === l.href ? "2px solid #1d4ed8" : "2px solid transparent",
                  transition: "all 0.2s",
                }}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => go("contato")}
          className="nav-desktop"
          style={{
            background: "#1d4ed8", color: "#fff", border: "none", cursor: "pointer",
            fontFamily: "var(--font-inter, sans-serif)", fontWeight: 600, fontSize: 14,
            padding: "10px 20px", borderRadius: 10, transition: "background 0.2s",
          }}
        >
          Fale Conosco
        </button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="nav-mobile"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#0f172a" }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "#fff", borderTop: "1px solid #e2e8f0",
            padding: "12px 24px", display: "flex", flexDirection: "column", gap: 4,
          }}
        >
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              style={{
                background: "none", border: "none", cursor: "pointer", textAlign: "left",
                padding: "12px", borderRadius: 8, color: "#475569",
                fontFamily: "var(--font-inter, sans-serif)", fontSize: 15, fontWeight: 500,
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => go("contato")}
            style={{
              marginTop: 8, background: "#1d4ed8", color: "#fff",
              border: "none", cursor: "pointer", fontWeight: 600,
              padding: "12px", borderRadius: 10,
              fontFamily: "var(--font-inter, sans-serif)", fontSize: 14,
            }}
          >
            Fale Conosco
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .nav-desktop { display: none !important; } }
        @media (min-width: 769px) { .nav-mobile { display: none !important; } }
      `}</style>
    </header>
  );
}