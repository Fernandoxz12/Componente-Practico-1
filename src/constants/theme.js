/* ─── PALETA ─────────────────────────────────────────────── */
export const C = {
  bg:      "#0d1117",
  surface: "#161b22",
  card:    "#1c2333",
  border:  "#30363d",
  accent:  "#58a6ff",
  accentG: "#3fb950",
  text:    "#e6edf3",
  muted:   "#8b949e",
  danger:  "#f85149",
};

/* ─── ESTILOS BASE ────────────────────────────────────────── */
export const base = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${C.bg}; color: ${C.text}; font-family: 'Segoe UI', system-ui, sans-serif; }
  a { text-decoration: none; color: inherit; }
  html { scroll-behavior: smooth; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fade { animation: fadeUp .5s ease both; }
`;
