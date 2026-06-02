import { useState } from "react";
import { C } from "../constants/theme";

/* ════════════════════════════════════════════════
   COMPONENTE: Card  (reutilizable)
   ════════════════════════════════════════════════ */
export default function Card({ icono, titulo, descripcion, color }) {
  const [abierto, setAbierto] = useState(false);
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.card,
        border: `1px solid ${hov ? color + "66" : C.border}`,
        borderRadius: 12, padding: "24px 22px",
        transition: "all .3s",
        transform: hov ? "translateY(-4px)" : "none",
        boxShadow: hov ? `0 8px 24px ${color}22` : "none",
      }}
    >
      <div style={{
        width: 46, height: 46, borderRadius: 10,
        background: color + "20", display: "flex",
        alignItems: "center", justifyContent: "center",
        fontSize: 22, marginBottom: 14,
        border: `1px solid ${color}33`,
      }}>{icono}</div>

      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: C.text }}>
        {titulo}
      </h3>
      <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{descripcion}</p>

      <button
        onClick={() => setAbierto(a => !a)}
        style={{
          marginTop: 14, background: "none",
          border: `1px solid ${C.border}`, borderRadius: 6,
          padding: "5px 12px", fontSize: 12, color: C.muted,
          cursor: "pointer", transition: "border-color .2s",
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = color}
        onMouseLeave={e => e.currentTarget.style.borderColor = C.border}
      >
        {abierto ? "▲ Cerrar" : "▼ Ver más"}
      </button>

      {abierto && (
        <p className="fade" style={{
          marginTop: 10, fontSize: 12, color: C.text,
          background: color + "11", borderLeft: `3px solid ${color}`,
          padding: "8px 10px", borderRadius: 4, lineHeight: 1.65,
        }}>
          Este componente recibe datos por <strong>props</strong> y gestiona su
          estado con <strong>useState</strong>. ¡Es reutilizable!
        </p>
      )}
    </div>
  );
}
