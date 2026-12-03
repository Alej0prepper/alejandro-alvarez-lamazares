import type { Metadata } from "next";
import Daily217Client from "./daily217-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 217 (Extraer una función pura)",
  description: "Separa el cálculo del envío de la consulta a la base de datos y comprueba el umbral de envío gratuito con xUnit.",
};

export default function Daily217Page() {
  return <Daily217Client />;
}
