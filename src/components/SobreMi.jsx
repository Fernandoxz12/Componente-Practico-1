import { useState } from "react";
import { C } from "../constants/theme";
import TituloSeccion from "./TituloSeccion";

/* ════════════════════════════════════════════════
   COMPONENTE: Sobre mí
   ════════════════════════════════════════════════ */
export default function SobreMi() {
  const [mostrarInfo, setMostrarInfo] = useState(false);

  const habilidades = [
    { nombre: "HTML",       nivel: 85, color: "#f0883e" },
    { nombre: "CSS",        nivel: 75, color: "#58a6ff" },
    { nombre: "JavaScript", nivel: 65, color: "#f0e050" },
    { nombre: "React",      nivel: 55, color: "#3fb950" },
  ];

  return (
    <section id="sobre-mi" style={{ padding: "80px 40px" }}>
      <TituloSeccion tag="SOBRE MÍ" titulo="¿Quién soy?" />

      <div style={{
        maxWidth: 700, margin: "40px auto 0",
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 16, padding: "36px",
      }}>
        {/* Avatar + datos */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          {/* Iniciales como avatar */}
          <div style={{
            width: 80, height: 80, borderRadius: "50%",
            background: "linear-gradient(135deg, #58a6ff33, #3fb95033)",
            border: `2px solid ${C.accent}55`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26, fontWeight: 800, color: C.accent,
            flexShrink: 0,
          }}>JG</div>

          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: 22, fontWeight: 800, color: C.text, marginBottom: 4 }}>
              Jostyn Fernando Garcia Vargas
            </h3>
            <span style={{
              display: "inline-block",
              background: "#3fb95022", border: "1px solid #3fb95044",
              borderRadius: 999, padding: "3px 12px",
              fontSize: 12, color: C.accentG, fontWeight: 600,
            }}>
              🎓 Ingeniería en Software
            </span>
          </div>
        </div>

        {/* Descripción */}
        <p style={{
          color: C.muted, fontSize: 15, lineHeight: 1.8,
          marginTop: 24, borderTop: `1px solid ${C.border}`, paddingTop: 20,
        }}>
          Soy estudiante de <strong style={{ color: C.text }}>Ingeniería en Software</strong>, 
          apasionado por el desarrollo web y la tecnología. Actualmente aprendiendo React 
          y JavaScript para construir aplicaciones modernas e interactivas.
        </p>

        {/* Botón mostrar habilidades */}
        <button
          onClick={() => setMostrarInfo(m => !m)}
          style={{
            marginTop: 20, background: "transparent",
            border: `1px solid ${C.accent}`, borderRadius: 8,
            padding: "9px 22px", color: C.accent,
            fontSize: 14, fontWeight: 600, cursor: "pointer",
            transition: "all .2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = C.accent + "22"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          {mostrarInfo ? "▲ Ocultar habilidades" : "▼ Ver habilidades"}
        </button>

        {/* Barras de habilidades */}
        {mostrarInfo && (
          <div className="fade" style={{ marginTop: 24 }}>
            {habilidades.map(h => (
              <div key={h.nombre} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{h.nombre}</span>
                  <span style={{ fontSize: 13, color: C.muted }}>{h.nivel}%</span>
                </div>
                <div style={{
                  background: C.border, borderRadius: 99, height: 8, overflow: "hidden",
                }}>
                  <div style={{
                    width: `${h.nivel}%`, height: "100%",
                    background: h.color, borderRadius: 99,
                    transition: "width .8s ease",
                  }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
