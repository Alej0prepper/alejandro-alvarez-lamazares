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
  after?: string;
  table?: { caption: string; headers: string[]; rows: string[][] };
};

const sections: LessonSection[] = [
  {
    "id": "symptom",
    "label": "1) El problema",
    "title": "«Debe cargar rápido» deja la decisión abierta",
    "subtitle": "Dos pruebas del mismo listado pueden medir escenarios distintos.",
    "chip": "Síntoma",
    "paragraphs": [
      "Una tarea incluye este requisito: «El listado de pedidos debe cargar rápido». El desarrollador lo prueba con veinte registros en su computadora. Responde en 80 milisegundos.",
      "QA lo prueba con cien mil registros y varias personas consultando simultáneamente. Algunas respuestas tardan tres segundos. Ambos probaron el listado, pero bajo condiciones diferentes. La palabra «rápido» no permite decidir si cumple lo esperado.",
      "Este es un escenario ilustrativo, no un resultado obtenido en este repositorio. La diferencia podría deberse al volumen, la carga o los recursos: son hipótesis que requieren comprobaciones comparables."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "Operación, condiciones y umbral",
    "subtitle": "Un requisito de rendimiento debe poder comprobarse.",
    "chip": "Criterio",
    "paragraphs": [
      "Un requisito de rendimiento necesita una operación, unas condiciones y un umbral verificable. Estas preguntas ayudan a definirlo. Los valores deben acordarse según la necesidad y el uso esperado; las cifras de hoy son ilustrativas."
    ],
    "table": {
      "caption": "Preguntas para definir la medición",
      "headers": [
        "Elemento",
        "Pregunta"
      ],
      "rows": [
        [
          "Operación",
          "¿Qué recorrido estamos midiendo?"
        ],
        [
          "Medición",
          "¿Dónde empieza y termina el tiempo?"
        ],
        [
          "Carga",
          "¿Cuántas solicitudes llegan y a qué ritmo?"
        ],
        [
          "Datos y entorno",
          "¿Con qué volumen y recursos?"
        ],
        [
          "Umbral",
          "¿Qué duración se acepta y para qué proporción?"
        ],
        [
          "Errores",
          "¿Cuántas operaciones pueden fallar?"
        ]
      ]
    }
  },
  {
    "id": "example",
    "label": "3) Ejemplo práctico",
    "title": "Un acuerdo que permite decidir",
    "subtitle": "Primera página de cincuenta pedidos.",
    "chip": "Requisito",
    "paragraphs": [
      "Transformamos la petición inicial: en el entorno de pruebas acordado, con cien mil pedidos cargados, la consulta de la primera página de cincuenta pedidos debe cumplir estas condiciones durante diez minutos de medición:"
    ],
    "bullets": [
      "Recibir veinte solicitudes por segundo.",
      "Completar al menos el 95 % de las respuestas exitosas en 500 milisegundos o menos.",
      "Mantener menos del 1 % de solicitudes fallidas sobre el total."
    ],
    "after": "El tiempo se mide desde que el cliente de pruebas inicia la solicitud hasta que recibe el cuerpo completo. Una respuesta exitosa devuelve el estado y contenido esperados. Las respuestas inesperadas y los timeouts cuentan como fallos. Se ejecutan dos minutos previos de calentamiento, fuera del intervalo de medición."
  },
  {
    "id": "percentile",
    "label": "4) Interpretar el umbral",
    "title": "La duración necesita una tasa de fallos",
    "subtitle": "Responder errores rápidamente no demuestra que la funcionalidad cumpla.",
    "chip": "p95",
    "paragraphs": [
      "Ahora existe una comprobación repetible. El umbral temporal describe aproximadamente lo que expresamos mediante p95: la duración por debajo de la cual queda el 95 % de las observaciones consideradas.",
      "En este requisito, las observaciones temporales son las respuestas exitosas. Por eso también especificamos una tasa de fallos: responder errores rápidamente no debería hacer que aceptemos la funcionalidad. Deben cumplirse ambos umbrales."
    ]
  },
  {
    "id": "backend",
    "label": "5) Cómo se aplica en .NET",
    "title": "Compara el mismo recorrido",
    "subtitle": "Cada medición responde a una pregunta diferente.",
    "chip": "Backend",
    "paragraphs": [
      "Supongamos este endpoint en una API .NET. Es un contrato ilustrativo, no un endpoint implementado en este repositorio. Podemos medir distintos tramos:"
    ],
    "snippet": "GET /orders?page=1&pageSize=50",
    "table": {
      "caption": "Tramos de una consulta de pedidos",
      "headers": [
        "Medición",
        "Qué permite observar"
      ],
      "rows": [
        [
          "Duración de una consulta a datos",
          "Tiempo de esa operación concreta."
        ],
        [
          "Duración de la petición dentro de ASP.NET Core",
          "Tiempo observado en el procesamiento de la aplicación."
        ],
        [
          "Duración desde el cliente de pruebas",
          "Tiempo observado al solicitar y recibir la respuesta."
        ]
      ]
    },
    "after": "Estas medidas ayudan a investigar, pero debes comparar el requisito con la medición que este define. Una consulta SQL de 30 milisegundos no demuestra que el cliente recibió la respuesta completa en menos de 500. Tampoco ese resultado demuestra cuánto tarda el navegador en mostrar la tabla: ese recorrido incluye trabajo adicional de la interfaz."
  },
  {
    "id": "qa",
    "label": "6) Mirada de QA",
    "title": "Fija el escenario antes de ejecutar",
    "subtitle": "El resultado queda limitado a las condiciones probadas.",
    "chip": "QA",
    "paragraphs": [
      "Antes de ejecutar la prueba, deja fijados los datos, recursos, configuración y patrón de solicitudes. Si cambian, documenta la diferencia. Registra también que el generador pudo mantener el ritmo acordado: si no lo alcanzó, no has demostrado el requisito bajo esa carga. Distingue estas cargas:"
    ],
    "bullets": [
      "Veinte solicitudes por segundo: define un ritmo de llegada.",
      "Veinte usuarios simultáneos: define actores concurrentes cuyo ritmo depende de sus acciones y esperas."
    ],
    "after": "No producen necesariamente la misma presión sobre el sistema. Una conclusión útil, con resultados ficticios, sería: «Con las condiciones acordadas, el 97 % de las respuestas exitosas terminó en 500 ms o menos y falló el 0,2 % de las solicitudes. Cumple ambos umbrales». Para otras consultas, volúmenes o cargas, necesitarás evidencia correspondiente."
  },
  {
    "id": "challenge",
    "label": "7) Mini reto",
    "title": "Haz medible una exportación",
    "subtitle": "Reescribe: «La exportación del informe debe ser rápida».",
    "chip": "Práctica",
    "paragraphs": [
      "Define cuántas filas contiene, cuántas exportaciones se ejecutan simultáneamente, dónde medirás el tiempo y qué resultado aceptarás."
    ]
  },
  {
    "id": "closing",
    "label": "8) Cierre",
    "title": "Un límite bajo condiciones definidas",
    "subtitle": "Una expectativa que el equipo puede comprobar.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: rápido significa completar una operación dentro de un límite, bajo condiciones definidas.",
      "Ya puedes convertir una expectativa de rendimiento en una condición que el equipo pueda comprobar. La operación, el escenario y ambos umbrales permiten decidir con evidencia qué se acepta.",
      "En el día 207, todavía planificado, veremos cómo distinguir restricciones obligatorias de preferencias negociables."
    ]
  }
];

export default function Daily206Client() {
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
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/203";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Requisitos · rendimiento medible</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/203"><span className={styles.kbd}>←</span> Día 203 (anterior disponible)</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>13/11/2026</div><div className={styles.badge}>Daily #206 • Production Backend</div><h2 className={styles.title}>Convertir «rápido» en un requisito medible</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Rendimiento</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Expresa una expectativa de rendimiento indicando qué operación se mide, bajo qué condiciones y qué resultado se acepta.</p></div>
      <nav className={styles.toc} aria-label="Índice">{sections.map((section) => <a key={section.id} href={`#${section.id}`} className={tocLinkClass(section.id)} aria-current={activeSection === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
      {sections.map((section) => <section className={styles.section} id={section.id} key={section.id}><div className={styles.shd}><div><h3>{section.title}</h3><p className={styles.sub}>{section.subtitle}</p></div><span className={styles.chip}>{section.chip}</span></div><div className={styles.sbd}>
        {section.paragraphs.map((paragraph) => <p className={styles.sub} key={paragraph}>{paragraph}</p>)}
        {section.snippet && <pre><code>{section.snippet}</code></pre>}
        {section.table && <table className={styles.sub}>
          <caption>{section.table.caption}</caption>
          <thead><tr>{section.table.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
          <tbody>{section.table.rows.map(([label, ...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table>}
        {section.bullets && <ul className={styles.bullets}>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        {section.after && <p className={styles.sub}>{section.after}</p>}
        {section.id === "challenge" && <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p>Propuesta ilustrativa por acordar: informe de 100 000 filas y cinco exportaciones simultáneas, en el entorno de pruebas documentado.</p>
            <p>Mide desde que el cliente inicia cada solicitud hasta recibir el archivo completo. En veinte tandas de cinco exportaciones, exige que al menos el 95 % de las exportaciones exitosas termine en 10 segundos o menos y que menos del 1 % del total falle.</p>
            <p>Una exportación exitosa contiene las filas y columnas esperadas y puede abrirse. Respuestas inesperadas, archivos incompletos y timeouts cuentan como fallos. Fija el timeout y el estado inicial antes de ejecutar; documenta los recursos y cualquier calentamiento.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/203">Día 203: definir un caso de uso</Link><Link className={styles.pill} href="/daily/155">Día 155: pruebas de carga</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/203"><span className={styles.kbd}>←</span> Día 203 (anterior disponible)</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
