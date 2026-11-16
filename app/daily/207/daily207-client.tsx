"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "../daily-lesson.module.css";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
  after?: string;
  table?: { caption: string; headers: string[]; rows: string[][] };
};

const sections: LessonSection[] = [
  {
    "id": "symptom",
    "label": "1) El problema",
    "title": "Cuatro afirmaciones, distintos fundamentos",
    "subtitle": "Una exportación de pedidos necesita límites claros.",
    "chip": "Síntoma",
    "paragraphs": [
      "El equipo necesita desarrollar una exportación de pedidos. Durante la conversación aparecen estas afirmaciones: «Tiene que funcionar en el servidor Linux existente», «El archivo debe ser CSV», «Deberíamos utilizar una biblioteca que ya conozco» y «Sería mejor generar el archivo en segundo plano».",
      "Todas suenan importantes, pero tienen fundamentos diferentes. Si las tratas como obligaciones, puedes descartar soluciones válidas. Si ignoras una condición realmente obligatoria, puedes entregar algo imposible de utilizar.",
      "Este es un escenario ficticio de aprendizaje. Nuestra hipótesis es que la conversación mezcla límites confirmados con preferencias y soluciones propuestas. Para comprobarlo, buscamos la consecuencia concreta de elegir otra opción."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "¿Qué pasaría si elegimos otra opción?",
    "subtitle": "La consecuencia debe apoyarse en información comprobable.",
    "chip": "Criterio",
    "paragraphs": [
      "Una restricción limita las soluciones aceptables: incumplirla hace que la propuesta no sea viable dentro del alcance acordado. Una preferencia favorece una alternativa, pero permite considerar otras si existe una razón suficiente.",
      "Pregunta: «¿Qué consecuencia concreta tendría elegir otra opción?». Una integración puede exigir un formato, el presupuesto aprobado puede limitar los recursos o la infraestructura disponible puede imponer una condición. La experiencia de una persona con una herramienta también importa, pero por sí sola no obliga a elegirla.",
      "La palabra «obligatorio» necesita una razón. La palabra «preferido» también aporta información: experiencia y facilidad de mantenimiento pueden influir mucho en una decisión. Si falta evidencia, registra la incertidumbre; no la conviertas automáticamente en una obligación ni en algo descartable."
    ]
  },
  {
    "id": "example",
    "label": "3) Ejemplo práctico",
    "title": "Clasificar después de comprobar",
    "subtitle": "Supongamos que confirmamos estos hechos para la exportación.",
    "chip": "Evidencia",
    "paragraphs": [
      "Contrastamos las afirmaciones con el entorno aprobado, el contrato del importador y la información del equipo. La clasificación queda limitada a esta entrega."
    ],
    "table": {
      "caption": "Afirmaciones y fundamento en el caso ficticio",
      "headers": [
        "Afirmación",
        "Evidencia disponible",
        "Clasificación"
      ],
      "rows": [
        [
          "Debe ejecutarse en Linux.",
          "El único entorno aprobado para esta entrega es Linux.",
          "Restricción de despliegue."
        ],
        [
          "Debe producir CSV con columnas determinadas.",
          "Otro sistema importa ese formato y no se modificará en esta entrega.",
          "Restricción de compatibilidad."
        ],
        [
          "Debe utilizar la biblioteca X.",
          "Un desarrollador ya la conoce; no existe otra obligación.",
          "Preferencia técnica."
        ],
        [
          "Debe ejecutarse en segundo plano.",
          "Todavía no se midieron duración ni consumo.",
          "Propuesta por evaluar."
        ]
      ]
    },
    "after": "La última propuesta puede ser razonable, pero aún falta justificarla. Primero necesitamos volumen de datos, duración aceptable y límites del entorno. Después podremos elegir cómo ejecutar la operación. Una propuesta técnica puede ser útil sin convertirse automáticamente en una obligación."
  },
  {
    "id": "backend",
    "label": "4) Criterio backend",
    "title": "Primero los límites; después la implementación",
    "subtitle": "Cómo se aplica en una aplicación .NET.",
    "chip": "Backend",
    "paragraphs": [
      "Las restricciones confirmadas orientan la implementación: la aplicación y sus dependencias deben funcionar en el entorno Linux acordado; la exportación debe respetar el contrato CSV del consumidor; la biblioteca elegida debe permitir cumplir ambos requisitos.",
      "Todavía podemos comparar una biblioteca compatible con una implementación pequeña, según la complejidad real del formato y el coste de mantenerla. Escribir CSV exige respetar el contrato, incluso cuando un valor contiene un separador, comillas o un salto de línea; concatenar campos sin considerar esos casos no demuestra compatibilidad.",
      "También podemos evaluar generación durante la petición o mediante una tarea en segundo plano. La decisión depende de las condiciones medidas y del comportamiento que necesite el usuario. Elegir segundo plano no demuestra por sí mismo que el archivo llegue a generarse correctamente."
    ],
    "after": "Decisión para este caso: conservar Linux y el contrato CSV, comparar herramientas compatibles y dejar pendiente el modo de ejecución hasta contar con mediciones. La preferencia por una biblioteca es un argumento dentro de las alternativas viables."
  },
  {
    "id": "record",
    "label": "5) Registrar el acuerdo",
    "title": "Una condición con motivo y alcance",
    "subtitle": "Un registro breve evita volver a discutir sobre supuestos.",
    "chip": "Decisión",
    "paragraphs": [
      "Deja visible qué limita la solución y cómo podría revisarse. Para nuestro ejemplo, el registro sería:"
    ],
    "bullets": [
      "Condición: conservar los nombres y el orden de las columnas del CSV.",
      "Motivo: compatibilidad con el importador existente.",
      "Alcance: esta entrega.",
      "Cambio posible: requiere acordar una actualización con el equipo responsable del importador."
    ],
    "after": "Una restricción puede cambiar, pero necesitamos saber quién puede acordarlo y qué consecuencias tendría. El desarrollador no debería asumir unilateralmente que dejó de aplicar. Si dos restricciones resultan incompatibles, hay que hacer visible el conflicto y revisar el acuerdo antes de cerrar la solución."
  },
  {
    "id": "qa",
    "label": "6) Mirada de QA",
    "title": "De la restricción al resultado observable",
    "subtitle": "Las preferencias se valoran con argumentos de claridad, esfuerzo y mantenimiento.",
    "chip": "QA",
    "paragraphs": [
      "Las restricciones deben producir comprobaciones concretas. En el entorno de pruebas objetivo y con datos ficticios, verifica el resultado de la exportación:"
    ],
    "bullets": [
      "Ejecutar la exportación en Linux con las dependencias acordadas y comprobar que termina generando el archivo esperado.",
      "Comparar nombres, orden de columnas y representación de valores con el contrato, incluyendo campos con separadores, comillas y saltos de línea.",
      "Importar el archivo generado en el sistema consumidor de pruebas y comprobar que se conservan las filas y los valores esperados."
    ],
    "after": "Que el archivo exista no demuestra que el consumidor pueda utilizarlo. Elegir una biblioteca diferente tampoco constituye por sí mismo un defecto si cumple lo acordado. Si no puedes probar el importador, registra esa limitación: una inspección local del CSV aporta evidencia parcial, sin confirmar toda la integración."
  },
  {
    "id": "challenge",
    "label": "7) Mini reto",
    "title": "Clasifica y señala qué falta",
    "subtitle": "Busca la consecuencia de elegir otra alternativa.",
    "chip": "Práctica",
    "paragraphs": [
      "Para cada afirmación, indica si describe una restricción confirmada, una preferencia o una propuesta por evaluar. Explica qué información necesitas antes de decidir."
    ],
    "steps": [
      "«Debe funcionar sin conexión porque el almacén pierde Internet».",
      "«Tiene que usar microservicios porque son más modernos».",
      "«Debe estar disponible el lunes porque ese día comienza la operación»."
    ]
  },
  {
    "id": "closing",
    "label": "8) Cierre",
    "title": "Obligaciones con evidencia; alternativas con argumentos",
    "subtitle": "Una regla para decidir sin convertir cada opinión en un límite.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: una restricción necesita una razón comprobable; una preferencia necesita argumentos para elegirla.",
      "Ya puedes distinguir obligaciones confirmadas, preferencias y propuestas que necesitan evaluación. El motivo y el alcance permiten comparar alternativas y reconocer cuándo hace falta revisar el acuerdo.",
      "En el día 208, todavía planificado, aprenderemos a dividir una funcionalidad en entregas verticales, pequeñas y utilizables."
    ]
  }
];

export default function Daily207Client() {
  const [activeSection, setActiveSection] = useState("symptom");

  useEffect(() => {
    const nodes = sections.map((section) => document.getElementById(section.id)).filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)), { rootMargin: "-45% 0px -50% 0px", threshold: 0.01 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || target?.isContentEditable || target?.closest("input, textarea, select, button, a, summary")) return;
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/206";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Requisitos · restricciones y preferencias</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/206"><span className={styles.kbd}>←</span> Día 206</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>16/11/2026</div><div className={styles.badge}>Daily #207 • Production Backend</div><h2 className={styles.title}>Distinguir restricciones de preferencias</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Decisiones</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Identifica qué condiciones son obligatorias y qué decisiones admiten alternativas antes de elegir cómo implementar una funcionalidad.</p></div>
      <nav className={styles.toc} aria-label="Índice">{sections.map((section) => <a key={section.id} href={`#${section.id}`} className={tocLinkClass(section.id)} aria-current={activeSection === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
      {sections.map((section) => <section className={styles.section} id={section.id} key={section.id}><div className={styles.shd}><div><h3>{section.title}</h3><p className={styles.sub}>{section.subtitle}</p></div><span className={styles.chip}>{section.chip}</span></div><div className={styles.sbd}>
        {section.paragraphs.map((paragraph) => <p className={styles.sub} key={paragraph}>{paragraph}</p>)}
        {section.steps && <ol className={styles.bullets}>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
        {section.table && <div style={{ overflowX: "auto" }}><table className={styles.sub} style={{ width: "100%", minWidth: 560, textAlign: "left" }}>
          <caption>{section.table.caption}</caption>
          <thead><tr>{section.table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
          <tbody>{section.table.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table></div>}
        {section.bullets && <ul className={styles.bullets}>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        {section.after && <p className={styles.sub}>{section.after}</p>}
        {section.id === "challenge" && <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p>Sin conexión: posible restricción operativa. Confirma qué tareas deben funcionar, durante cuánto tiempo y con qué datos disponibles; perder Internet no define por sí solo todo el comportamiento esperado.</p>
            <p>Microservicios: propuesta técnica apoyada en una preferencia por modernidad. Falta una necesidad comprobable que obligue a esa arquitectura. Compara alternativas y su coste de operación antes de elegir.</p>
            <p>Lunes: posible restricción de plazo si el inicio de la operación está confirmado y la entrega es indispensable. Aclara la fecha y hora exactas, el alcance mínimo requerido y quién puede acordar un cambio.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/206">Día 206: rendimiento medible</Link><Link className={styles.pill} href="/daily/202">Día 202: separar problema y solución</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/206"><span className={styles.kbd}>←</span> Día 206</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
