import { C } from "../constants/theme";
import TituloSeccion from "./TituloSeccion";
import Card from "./Card";

/* ════════════════════════════════════════════════
   COMPONENTE: Servicios
   ════════════════════════════════════════════════ */
export default function Servicios() {
  const items = [
    { icono: "⚛️", titulo: "Componentes React", color: C.accent,
      descripcion: "Bloques reutilizables de UI con su propia lógica y estado." },
    { icono: "🎣", titulo: "useState & useEffect", color: "#3fb950",
      descripcion: "Hooks para manejar el estado y los efectos secundarios." },
    { icono: "⚡", titulo: "Eventos JS", color: "#f0883e",
      descripcion: "onClick, onChange y más dan vida interactiva a la app." },
    { icono: "🎨", titulo: "CSS Dinámico", color: "#d2a8ff",
      descripcion: "Estilos que cambian en tiempo real según el estado." },
  ];

  return (
    <section id="servicios" style={{ padding: "80px 40px" }}>
      <TituloSeccion tag="SERVICIOS" titulo="¿Qué usamos?" />
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
        gap: 18, marginTop: 40,
      }}>
        {items.map((item, i) => <Card key={i} {...item} />)}
      </div>
    </section>
  );
}
