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
  snippet?: string;
  quote?: string;
  after?: string;
  table?: { caption: string; headers: string[]; rows: string[][] };
};

const sections: LessonSection[] = [
  {
    "id": "symptom",
    "label": "1) El problema",
    "title": "«Dos días» oculta trabajos diferentes",
    "subtitle": "Una cifra puede esconder varias suposiciones.",
    "chip": "Síntoma",
    "paragraphs": [
      "Te preguntan cuánto tardarás en añadir la cancelación de reservas. Respondes: «Dos días». Después descubres que falta definir quién puede cancelar, que debes conservar un historial y que otro equipo tiene que actualizar un consumidor de la API.",
      "La cifra inicial ocultaba varias suposiciones. Cada persona entendió un trabajo diferente. Una estimación resulta más útil cuando explica qué incluye y de qué depende."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "Un rango con condiciones explícitas",
    "subtitle": "Una previsión basada en la información disponible.",
    "chip": "Criterio",
    "paragraphs": [
      "Para comunicar una estimación, combina cuatro elementos:"
    ],
    "bullets": [
      "Alcance: qué trabajo estás estimando.",
      "Rango: cuánto esfuerzo prevés.",
      "Supuestos: qué condiciones das por ciertas.",
      "Incertidumbres: qué desconoces y podría modificar el resultado."
    ],
    "quote": "«Estimo entre 12 y 20 horas de trabajo efectivo para implementar y validar el endpoint de cancelación, suponiendo que podemos reutilizar los permisos existentes y que no necesitamos cambiar el esquema de datos».",
    "after": "Ahora otra persona puede revisar la previsión y detectar desacuerdos. El rango expresa una previsión condicionada; no garantiza una fecha ni cubre requisitos nuevos sin límite."
  },
  {
    "id": "estimate",
    "label": "3) Ejemplo práctico",
    "title": "Contar el trabajo que acompaña al código",
    "subtitle": "Desglose ilustrativo para una API existente; la interfaz de usuario queda fuera.",
    "chip": "Comprobación",
    "paragraphs": [
      "Antes de dar el rango, repasamos contrato, implementación, pruebas y entrega. Los números siguientes son ilustrativos; no son mediciones de un proyecto real."
    ],
    "table": {
      "caption": "Esfuerzo incluido en la cancelación de reservas",
      "headers": [
        "Trabajo incluido",
        "Esfuerzo estimado"
      ],
      "rows": [
        [
          "Confirmar contrato y reglas",
          "2–4 horas"
        ],
        [
          "Implementar la cancelación",
          "4–6 horas"
        ],
        [
          "Integrar y comprobar escenarios",
          "4–6 horas"
        ],
        [
          "Atender revisión y validar el despliegue",
          "2–4 horas"
        ],
        [
          "Total",
          "12–20 horas"
        ]
      ]
    },
    "bullets": [
      "Ya existe una forma de identificar al usuario.",
      "Los permisos actuales permiten expresar quién puede cancelar.",
      "El modelo tiene los datos necesarios.",
      "El entorno de pruebas está disponible.",
      "Se aplican las reglas de cancelación ya acordadas."
    ],
    "after": "Estos son los supuestos que documentamos. Señalamos además una incertidumbre: «Todavía no sabemos si la cancelación debe notificar a un sistema externo». Si esa notificación entra en el alcance, revisaremos la estimación. El desglose ayuda a recordar trabajo que se omite al pensar únicamente en escribir código."
  },
  {
    "id": "backend",
    "label": "4) Criterio backend",
    "title": "Revisar el recorrido real del cambio",
    "subtitle": "Cómo se aplica en una API de ASP.NET Core.",
    "chip": "Backend",
    "paragraphs": [
      "Antes de estimar, sigue el recorrido del endpoint en la aplicación existente. Aunque parezca pequeño, puede necesitar varias comprobaciones y efectos:"
    ],
    "snippet": "POST /reservations/{id}/cancel",
    "bullets": [
      "Comprobar permisos y estado de la reserva.",
      "Aplicar y persistir la transición.",
      "Resolver intentos repetidos o concurrentes según el contrato.",
      "Verificar respuestas y efectos mediante pruebas."
    ],
    "after": "Si esas piezas ya existen y pueden reutilizarse, tienes una base distinta de la de un proyecto que todavía debe construirlas. Comprueba esa reutilización en el código y las pruebas antes de tratarla como un hecho. Las tareas parecidas que el equipo completó también aportan una referencia: compara su alcance y dificultades antes de trasladar sus tiempos."
  },
  {
    "id": "delivery",
    "label": "5) Esfuerzo y entrega",
    "title": "Doce horas no significan terminar mañana",
    "subtitle": "Disponibilidad y dependencias cambian el tiempo transcurrido.",
    "chip": "Planificación",
    "paragraphs": [
      "Si puedes dedicar cuatro horas efectivas al día, un rango de 12–20 horas equivale a 3–5 jornadas de trabajo, antes de añadir esperas externas.",
      "La revisión de otra persona, un acceso pendiente o una ventana de despliegue pueden ampliar el tiempo transcurrido. El esfuerzo de atender la revisión está incluido en el desglose; la espera hasta que alguien revise es una dependencia distinta.",
      "Para comunicar una fecha, considera tanto el esfuerzo como la disponibilidad y las dependencias. Si otro equipo debe actualizar un consumidor de la API, aclara quién estima ese trabajo y cuándo lo necesitas para completar la entrega."
    ]
  },
  {
    "id": "qa",
    "label": "6) Mirada de QA",
    "title": "La validación forma parte de la previsión",
    "subtitle": "Aclarar qué resultado estás estimando.",
    "chip": "QA",
    "paragraphs": [
      "Pregunta qué significa “terminado”: ¿código escrito, cambio integrado o comportamiento comprobado en el entorno objetivo? Ese acuerdo modifica el trabajo incluido.",
      "Para esta cancelación, contempla pruebas que comprueben el estado persistido y la respuesta prevista por el contrato. Incluye un intento sin permisos y los escenarios repetidos o concurrentes acordados; enviar una petición por sí solo no demuestra el resultado.",
      "Si una incertidumbre domina la previsión, puedes investigarla primero mediante el spike de la clase anterior. Después, actualiza el rango con la nueva evidencia.",
      "Registra qué cambió: alcance, supuesto, dificultad descubierta o disponibilidad. Así la revisión de la estimación sirve para aprender y permite explicar por qué la previsión anterior dejó de aplicar."
    ]
  },
  {
    "id": "challenge",
    "label": "7) Mini reto",
    "title": "Reescribir «La importación estará en tres días»",
    "subtitle": "Una previsión que otra persona pueda revisar.",
    "chip": "Práctica",
    "paragraphs": [
      "Incluye el trabajo cubierto, un rango, dos supuestos y una incertidumbre que obligaría a revisarlo. Distingue el esfuerzo de la fecha de entrega."
    ]
  },
  {
    "id": "closing",
    "label": "8) Cierre",
    "title": "Una previsión comprensible y revisable",
    "subtitle": "Hacer visibles las condiciones permite discutir el mismo trabajo.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: toda estimación necesita un alcance y unas condiciones que expliquen su rango.",
      "Ya puedes comunicar una previsión que otras personas puedan entender y revisar. Comprueba los supuestos y actualiza la estimación cuando cambie la evidencia.",
      "En el día 213 acordaremos qué significa «terminado» y qué evidencia permite cerrar una entrega."
    ]
  }
];

export default function Daily212Client() {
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
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/211";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Planificación · estimaciones</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/211"><span className={styles.kbd}>←</span> Día 211</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>24/11/2026</div><div className={styles.badge}>Daily #212 • Production Backend</div><h2 className={styles.title}>Estimar haciendo visibles los supuestos</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Estimación</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Expresa una estimación como un rango y explica qué condiciones podrían cambiarla.</p></div>
      <nav className={styles.toc} aria-label="Índice">{sections.map((section) => <a key={section.id} href={`#${section.id}`} className={tocLinkClass(section.id)} aria-current={activeSection === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
      {sections.map((section) => <section className={styles.section} id={section.id} key={section.id}><div className={styles.shd}><div><h3>{section.title}</h3><p className={styles.sub}>{section.subtitle}</p></div><span className={styles.chip}>{section.chip}</span></div><div className={styles.sbd}>
        {section.paragraphs.map((paragraph) => <p className={styles.sub} key={paragraph}>{paragraph}</p>)}
        {section.snippet && <pre><code>{section.snippet}</code></pre>}
        {section.table && <div style={{ overflowX: "auto" }}><table className={styles.sub} style={{ width: "100%", minWidth: 560, textAlign: "left" }}>
          <caption>{section.table.caption}</caption>
          <thead><tr>{section.table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
          <tbody>{section.table.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table></div>}
        {section.bullets && <ul className={styles.bullets}>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        {section.quote && <blockquote className={styles.quote}>{section.quote}</blockquote>}
        {section.after && <p className={styles.sub}>{section.after}</p>}
        {section.id === "challenge" && <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p>«Estimo entre 12 y 20 horas efectivas para implementar la lectura del CSV, validar sus filas, guardar los registros y comprobar los errores y el resultado de la importación».</p>
            <p>Supuestos: el formato y las reglas de validación ya están acordados; el modelo actual permite guardar los datos sin migraciones. Incertidumbre: todavía no sabemos si debemos consultar un sistema externo por cada fila; si se exige, revisaremos el rango.</p>
            <p>Con cuatro horas efectivas al día serían 3–5 jornadas, más las esperas de revisión y despliegue. Es un ejemplo ilustrativo: la previsión real necesita revisar el recorrido y las referencias del equipo.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/213">Día 213: acordar qué significa «terminado»</Link><Link className={styles.pill} href="/daily/211">Día 211: investigar con un spike</Link><Link className={styles.pill} href="/daily/209">Día 209: alcance de una primera versión</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/211"><span className={styles.kbd}>←</span> Día 211</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
