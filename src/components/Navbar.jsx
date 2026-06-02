import { useState, useEffect } from "react";
import { C } from "../constants/theme";

/* ════════════════════════════════════════════════
   COMPONENTE: Navbar
   ════════════════════════════════════════════════ */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activo, setActivo] = useState("inicio");

  const secciones = ["inicio", "sobre-mi", "servicios", "proyectos", "galeria", "contacto"];

  useEffect(() => {
    const fn = () => {
      // Fondo de navbar al hacer scroll
      setScrolled(window.scrollY > 30);

      // Detectar qué sección está visible
      let seccionActual = "inicio";
      for (const id of secciones) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 80) seccionActual = id;
        }
      }
      setActivo(seccionActual);
    };

    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Scroll suave al hacer clic
  function irA(e, id) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 99,
      height: 60,
      background: scrolled ? "rgba(13,17,23,.92)" : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.border}` : "none",
      transition: "all .3s",
      display: "flex", alignItems: "center",
      padding: "0 40px",
    }}>
      {/* Logo */}
      <span style={{ fontWeight: 700, fontSize: 20, color: C.accent, flex: 1 }}>
        Mi Proyecto
      </span>

      {/* Links */}
      <div style={{ display: "flex", gap: 30 }}>
        {secciones.map(l => {
          const esActivo = activo === l;
          return (
            <a
              key={l}
              href={`#${l}`}
              onClick={e => irA(e, l)}
              style={{
                color: esActivo ? C.accent : C.muted,
                fontSize: 14, fontWeight: esActivo ? 700 : 500,
                textTransform: "capitalize",
                textDecoration: "none",
                transition: "all .2s",
                borderBottom: esActivo ? `2px solid ${C.accent}` : "2px solid transparent",
                paddingBottom: 4,
              }}
              onMouseEnter={e => { if (!esActivo) e.currentTarget.style.color = C.text; }}
              onMouseLeave={e => { if (!esActivo) e.currentTarget.style.color = C.muted; }}
            >{l}</a>
          );
        })}
      </div>
    </nav>
  );
}
