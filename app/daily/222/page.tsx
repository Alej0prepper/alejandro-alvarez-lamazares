import type { Metadata } from "next";
import Daily222Client from "./daily222-client";

export const metadata: Metadata = {
  title: "Daily Backend - Día 222 (Composición frente a herencia)",
  description: "Decide cuándo heredar y cuándo delegar mediante un informe en .NET que escribe en memoria o en disco con TextWriter y una prueba de xUnit.",
};

export default function Daily222Page() {
  return <Daily222Client />;
}
