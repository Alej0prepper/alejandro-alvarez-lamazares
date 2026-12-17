import type { Metadata } from "next";
import HttpClient from "./client";

export const metadata: Metadata = {
  title: "Cliente HTTP",
  description: "Prepara, envía y verifica peticiones HTTP desde el navegador.",
};

export default function PostmanPage() {
  return <HttpClient />;
}
