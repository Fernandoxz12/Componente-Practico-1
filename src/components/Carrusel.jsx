import { useState } from "react";
import { C } from "../constants/theme";
import TituloSeccion from "./TituloSeccion";

/* ════════════════════════════════════════════════
   COMPONENTE: Carrusel de tarjetas
   ════════════════════════════════════════════════ */
export default function Carrusel() {
  const tarjetas = [
    { emoji: "🌐", titulo: "Desarrollo Web",     desc: "Creamos sitios modernos con React, HTML y CSS adaptados a cualquier dispositivo.", color: "#58a6ff" },
    { emoji: "📱", titulo: "Diseño Responsive",  desc: "Interfaces que se ven perfectas en celular, tablet y computadora.",              color: "#3fb950" },
    { emoji: "⚡", titulo: "Alto Rendimiento",   desc: "Aplicaciones rápidas y optimizadas gracias al Virtual DOM de React.",           color: "#f0883e" },
    { emoji: "🔒", titulo: "Seguridad",          desc: "Buenas prácticas de desarrollo para proteger los datos del usuario.",           color: "#d2a8ff" },
    { emoji: "🎨", titulo: "UI Personalizada",   desc: "Diseños únicos con estilos dinámicos y animaciones en CSS.",                    color: "#f85149" },
  ];

  const [actual, setActual] = useState(0);

  function anterior() {
    setActual(i => (i - 1 + tarjetas.length) % tarjetas.length);
  }

  function siguiente() {
    setActual(i => (i + 1) % tarjetas.length);
  }

  const t = tarjetas[actual];

  return (
    <section id="galeria" style={{ padding: "80px 40px", textAlign: "center" }}>
      <TituloSeccion tag="GALERÍA" titulo="Cambio de tarjetas" />
      <p style={{ color: C.muted, fontSize: 14, marginTop: 8, marginBottom: 40 }}>
        Ejemplo de cambio de tarjeta con useState — botones ← →
      </p>

      {/* Tarjeta activa */}
      <div key={actual} className="fade" style={{
        maxWidth: 420, margin: "0 auto",
        background: C.card,
        border: `1px solid ${t.color}55`,
        borderRadius: 16, padding: "40px 32px",
        boxShadow: `0 8px 32px ${t.color}22`,
      }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>{t.emoji}</div>
        <h3 style={{ fontSize: 22, fontWeight: 700, color: t.color, marginBottom: 12 }}>
          {t.titulo}
        </h3>
        <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.7 }}>{t.desc}</p>
      </div>

      {/* Controles */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 32 }}>
        <button onClick={anterior} style={{
          background: C.surface, border: `1px solid ${C.border}`,
          color: C.text, borderRadius: 8, padding: "10px 22px",
          fontSize: 18, cursor: "pointer", transition: "border-color .2s",
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = C.accent}
          onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
        >←</button>

        {/* Indicadores de puntos */}
        <div style={{ display: "flex", gap: 8 }}>
          {tarjetas.map((_, i) => (
            <button key={i} onClick={() => setActual(i)} style={{
              width: i === actual ? 24 : 8, height: 8,
              borderRadius: 99, border: "none",
              background: i === actual ? C.accent : C.border,
              cursor: "pointer", transition: "all .3s",
              padding: 0,
            }} />
          ))}
        </div>

        <button onClick={siguiente} style={{
          background: C.surface, border: `1px solid ${C.border}`,
          color: C.text, borderRadius: 8, padding: "10px 22px",
          fontSize: 18, cursor: "pointer", transition: "border-color .2s",
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = C.accent}
          onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
        >→</button>
      </div>

      {/* Contador de posición */}
      <p style={{ color: C.muted, fontSize: 13, marginTop: 16 }}>
        {actual + 1} / {tarjetas.length}
      </p>
    </section>
  );
}
