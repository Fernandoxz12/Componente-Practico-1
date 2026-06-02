import { C } from "../constants/theme";

/* ════════════════════════════════════════════════
   COMPONENTE: TituloSeccion  (util reutilizable)
   ════════════════════════════════════════════════ */
export default function TituloSeccion({ tag, titulo }) {
  return (
    <div style={{ textAlign: "center" }}>
      <span style={{
        fontSize: 11, fontWeight: 700, letterSpacing: ".1em",
        color: C.accent, display: "block", marginBottom: 10,
      }}>{tag}</span>
      <h2 style={{
        fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
        fontWeight: 800, color: C.text,
      }}>{titulo}</h2>
    </div>
  );
}
