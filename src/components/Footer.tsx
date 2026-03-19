import { GraduationCap, Heart } from "lucide-react";

const links = [
  { label: "Início", href: "hero" },
  { label: "História", href: "historia" },
  { label: "Grade Curricular", href: "grade" },
  { label: "Galeria", href: "galeria" },
  { label: "Contato", href: "contato" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#f8fafc", borderTop: "1px solid #e2e8f0", padding: "48px 0 32px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>

        {/* Top row */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 32, marginBottom: 32 }}>

          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "#1d4ed8", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <GraduationCap size={20} color="#fff" strokeWidth={2.5} />
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-merriweather, serif)", fontWeight: 700, color: "#0f172a", fontSize: 15, margin: 0 }}>
                PEI Prof. Christino Cabral
              </p>
              <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 11, color: "#94a3b8", letterSpacing: "0.08em", textTransform: "uppercase", margin: 0 }}>
                Escola Pública de Excelência · Bauru/SP
              </p>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {links.map((l) => (
              <a key={l.href} href={"#" + l.href} style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 14, color: "#64748b", textDecoration: "none", padding: "4px 10px", borderRadius: 6 }}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, color: "#94a3b8", margin: 0 }}>
            Secretaria de Educação do Estado de São Paulo · Diretoria de Ensino – Região de Bauru
          </p>
          <p style={{ fontFamily: "var(--font-inter, sans-serif)", fontSize: 12, color: "#94a3b8", margin: 0, display: "flex", alignItems: "center", gap: 4 }}>
            © {new Date().getFullYear()} · Feito com
            <Heart size={12} color="#1d4ed8" fill="#1d4ed8" />
            para a educação
          </p>
        </div>

      </div>
    </footer>
  );
}