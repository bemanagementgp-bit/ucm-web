import type { Metadata } from "next";

// La página es un componente cliente y no puede exportar metadata: va en este layout.
export const metadata: Metadata = {
  // Objeto y no texto suelto: un título simple acá le sacaría la marca a las páginas hijas.
  title: {
    default: "Contacto y sedes en La Plata y City Bell",
    template: "%s | UCM – Unidad de Cuidado Mamario",
  },
  description:
    "Direcciones, teléfonos y WhatsApp de las sedes de UCM, Unidad de Cuidado Mamario, en La Plata y City Bell.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
