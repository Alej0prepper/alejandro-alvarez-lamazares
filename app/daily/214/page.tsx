import type { Metadata } from "next";
import Daily214Client from "./daily214-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 214 (Leer código siguiendo un dato)",
  description: "Rastrea una cantidad desde la solicitud hasta el resultado en un carrito .NET y comprueba con QA dónde cambia el valor.",
};

export default function Daily214Page() {
  return <Daily214Client />;
}
