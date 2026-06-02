import { useState } from "react";
import { C } from "../constants/theme";
import TituloSeccion from "./TituloSeccion";

/* ════════════════════════════════════════════════
   COMPONENTE: Contador
   ════════════════════════════════════════════════ */
export default function Contador() {
  const [num, setNum] = useState(0);

  const color = num > 0 ? C.accentG : num < 0 ? C.danger : C.accent;

  return (
    <section id="proyectos" style={{
      padding: "80px 40px",
      background: `linear-gradient(180deg, transparent, #111827 40%, #111827 60%, transparent)`,
    }}>
      <TituloSeccion tag="INTERACTIVIDAD" titulo="Contador con estado" />
      <p style={{ color: C.muted, textAlign: "center", marginTop: 8, fontSize: 14 }}>
        useState + onClick — el color cambia según el valor
      </p>

      <div style={{
        maxWidth: 340, margin: "36px auto 0",
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: 14, padding: "32px",
        textAlign: "center",
      }}>
        <div style={{
          fontSize: 72, fontWeight: 800, color,
          transition: "color .3s", lineHeight: 1,
          marginBottom: 24,
        }}>{num}</div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          {[
            { label: "−", fn: () => setNum(n => n - 1), bg: "#f85149" },
            { label: "Reset", fn: () => setNum(0), bg: C.muted },
            { label: "+", fn: () => setNum(n => n + 1), bg: "#3fb950" },
          ].map(b => (
            <button key={b.label} onClick={b.fn} style={{
              background: b.bg + "22", color: b.bg,
              border: `1px solid ${b.bg}55`,
              borderRadius: 8, padding: "10px 20px",
              fontSize: 18, fontWeight: 700, cursor: "pointer",
              transition: "background .2s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = b.bg + "44"}
              onMouseLeave={e => e.currentTarget.style.background = b.bg + "22"}
            >{b.label}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
