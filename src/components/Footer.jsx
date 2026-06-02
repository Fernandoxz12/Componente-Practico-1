import { useState } from "react";
import { C } from "../constants/theme";

/* ════════════════════════════════════════════════
   COMPONENTE: Footer
   ════════════════════════════════════════════════ */
export default function Footer() {
  const [input, setInput] = useState("");
  const [enviado, setEnviado] = useState(false);

  function enviar() {
    if (!input.trim()) return;
    setEnviado(true);
    setInput("");
    setTimeout(() => setEnviado(false), 3000);
  }

  return (
    <footer id="contacto" style={{
      borderTop: `1px solid ${C.border}`,
      padding: "60px 40px 30px",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: 40,
    }}>
      <div>
        <p style={{ color: C.accent, fontWeight: 700, fontSize: 18, marginBottom: 10 }}>
          Mi Proyecto
        </p>
        <p style={{ color: C.muted, fontSize: 13, lineHeight: 1.7 }}>
          Proyecto universitario para aprender React y JavaScript con componentes reutilizables.
        </p>
      </div>

      <div>
        <p style={{ fontWeight: 600, marginBottom: 12 }}>Tecnologías</p>
        {["React 18", "JavaScript ES2024", "CSS-in-JS", "Hooks (useState, useEffect)"].map(t => (
          <p key={t} style={{ color: C.muted, fontSize: 13, marginBottom: 6 }}>· {t}</p>
        ))}
      </div>

      <div>
        <p style={{ fontWeight: 600, marginBottom: 16 }}>Contacto</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Email */}
          <a href="mailto:jgarciav30@unemi.edu.ec" style={{
            display: "flex", alignItems: "center", gap: 10,
            background: C.card, border: `1px solid ${C.border}`,
            borderRadius: 8, padding: "10px 14px",
            textDecoration: "none", transition: "all .2s",
            color: C.text,
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.accent; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "none"; }}
          >
            <span style={{ fontSize: 18 }}>✉️</span>
            <div>
              <p style={{ fontSize: 11, color: C.muted, marginBottom: 1 }}>Email</p>
              <p style={{ fontSize: 13, color: C.accent, fontWeight: 500 }}>jgarciav30@unemi.edu.ec</p>
            </div>
          </a>

          {/* Teléfono */}
          <a href="tel:+593969237338" style={{
            display: "flex", alignItems: "center", gap: 10,
            background: C.card, border: `1px solid ${C.border}`,
            borderRadius: 8, padding: "10px 14px",
            textDecoration: "none", transition: "all .2s",
            color: C.text,
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = C.accentG; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "none"; }}
          >
            <span style={{ fontSize: 18 }}>📱</span>
            <div>
              <p style={{ fontSize: 11, color: C.muted, marginBottom: 1 }}>Celular</p>
              <p style={{ fontSize: 13, color: C.accentG, fontWeight: 500 }}>0969237338</p>
            </div>
          </a>
        </div>
      </div>

      {/* Redes sociales */}
      <div style={{ gridColumn: "1 / -1", borderTop: `1px solid ${C.border}`, paddingTop: 24 }}>
        <p style={{ fontWeight: 600, marginBottom: 16, textAlign: "center" }}>Síguenos en</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <a
            href="https://discord.gg/HcfJN6W7x"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "#5865F222", border: "1px solid #5865F255",
              borderRadius: 10, padding: "10px 20px",
              color: "#7289da", fontWeight: 600, fontSize: 14,
              textDecoration: "none", transition: "all .2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = "#5865F244";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "#5865F222";
              e.currentTarget.style.transform = "none";
            }}
          >
            {/* Ícono Discord SVG */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#7289da">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            Únete a Discord
          </a>
        </div>
      </div>

      <div style={{
        gridColumn: "1 / -1",
        borderTop: `1px solid ${C.border}`,
        paddingTop: 20, textAlign: "center",
        color: C.muted, fontSize: 13,
      }}>
        © 2026 Mi Proyecto · Proyecto académico hecho con ⚛️ React + JavaScript
      </div>
    </footer>
  );
}
