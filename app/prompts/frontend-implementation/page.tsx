import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import path from "node:path";
import PromptViewer from "../implement-class/prompt-viewer";

export const metadata: Metadata = {
  title: "Preparar un prompt de implementación frontend | Backend Knowledge Lab",
  description: "Prompt para analizar un proyecto y redactar instrucciones de implementación frontend basadas en sus requisitos, diseño y backend.",
};

export default async function FrontendImplementationPromptPage() {
  const promptPath = path.join(process.cwd(), "docs", "prompts", "frontend-implementation.md");
  const prompt = await readFile(promptPath, "utf8");

  return <PromptViewer
    prompt={prompt}
    title="Preparar un prompt de implementación frontend"
    description="Guía para redactar un prompt específico para el proyecto a partir de las fuentes disponibles. La implementación del frontend se realiza posteriormente."
  />;
}
