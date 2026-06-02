import { useState } from "react";
import { C } from "../constants/theme";

/* ════════════════════════════════════════════════
   COMPONENTE: Hero
   ════════════════════════════════════════════════ */
export default function Hero() {
  const [mensaje, setMensaje] = useState("");
  const [btnHover, setBtnHover] = useState(false);

  const frases = [
    "¡Gracias por visitar! 🎉",
    "React es increíble ⚛️",
    "¡Tú puedes aprender esto! 💪",
  ];
  const [fraseIdx, setFraseIdx] = useState(0);

  function handleClick() {
    setMensaje(frases[fraseIdx]);
    setFraseIdx(i => (i + 1) % frases.length);
  }

  return (
    <section id="inicio" style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "80px 20px 60px",
      background: `radial-gradient(ellipse 80% 50% at 50% 30%, #1f2d4a 0%, ${C.bg} 70%)`,
      position: "relative", overflow: "hidden",
    }}>
      {/* Círculos decorativos de fondo */}
      <div style={{
        position: "absolute", width: 400, height: 400, borderRadius: "50%",
        border: `1px solid ${C.border}`, top: "50%", left: "50%",
        transform: "translate(-50%,-50%)", opacity: .3, pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", width: 620, height: 620, borderRadius: "50%",
        border: `1px solid ${C.border}`, top: "50%", left: "50%",
        transform: "translate(-50%,-50%)", opacity: .15, pointerEvents: "none",
      }}/>

      <div className="fade" style={{ position: "relative", zIndex: 1 }}>
        {/* Chip */}
        <span style={{
          display: "inline-block", background: "#1f2d4a",
          border: `1px solid ${C.accent}44`, borderRadius: 999,
          padding: "4px 14px", fontSize: 12, color: C.accent,
          fontWeight: 600, letterSpacing: ".06em", marginBottom: 24,
        }}>⚛️ PROYECTO REACT · 2026</span>

        <h1 style={{
          fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
          fontWeight: 800, lineHeight: 1.1, marginBottom: 16,
          color: C.text,
        }}>
          Mi Landing Page<br />
          <span style={{ color: C.accent }}>con React</span>
        </h1>

        <p style={{ fontSize: 17, color: C.muted, marginBottom: 36, maxWidth: 500 }}>
          Aprendiendo componentes, estados y eventos de JavaScript en React.
        </p>

        <button
          onClick={handleClick}
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          style={{
            background: btnHover ? C.accent : "transparent",
            color: btnHover ? C.bg : C.accent,
            border: `1px solid ${C.accent}`,
            borderRadius: 8, padding: "12px 32px",
            fontSize: 15, fontWeight: 600, cursor: "pointer",
            transition: "all .25s",
          }}
        >
          Haz clic aquí
        </button>

        {mensaje && (
          <p className="fade" style={{
            marginTop: 20, fontSize: 18, fontWeight: 600,
            color: C.accentG,
          }}>{mensaje}</p>
        )}
      </div>
    </section>
  );
}
