import type { Metadata } from "next";

// La página es un componente cliente y no puede exportar metadata: va en este layout.
export const metadata: Metadata = {
  // Objeto y no texto suelto: un título simple acá le sacaría la marca a las páginas hijas.
  title: {
    default: "Profesionales especialistas en salud mamaria",
    template: "%s | UCM – Unidad de Cuidado Mamario",
  },
  description:
    "Conocé al equipo multidisciplinario de UCM, Unidad de Cuidado Mamario, y buscá por especialidad y sede en La Plata y City Bell.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
