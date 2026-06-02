import { useEffect } from "react";
import { base } from "./constants/theme";

import Navbar    from "./components/Navbar";
import Hero      from "./components/Hero";
import SobreMi   from "./components/SobreMi";
import Servicios from "./components/Servicios";
import Contador  from "./components/Contador";
import Carrusel  from "./components/Carrusel";
import Footer    from "./components/Footer";

export default function App() {
  useEffect(() => {
    const s = document.createElement("style");
    s.textContent = base;
    document.head.appendChild(s);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <SobreMi />
      <Servicios />
      <Contador />
      <Carrusel />
      <Footer />
    </>
  );
}
