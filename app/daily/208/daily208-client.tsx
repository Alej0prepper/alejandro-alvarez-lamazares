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
  snippet?: string;
  after?: string;
  table?: { caption: string; headers: string[]; rows: string[][] };
};

const sections: LessonSection[] = [
  {
    "id": "symptom",
    "label": "1) El problema",
    "title": "Hay componentes, pero nadie puede utilizar un informe",
    "subtitle": "Terminar piezas no equivale a entregar una capacidad.",
    "chip": "Síntoma",
    "paragraphs": [
      "El equipo debe crear una sección de informes de pedidos. Divide el trabajo por capas: primero todas las consultas, después todos los endpoints, luego todas las pantallas y, al final, conectar las partes y probar.",
      "En este escenario ficticio, después de varios días hay bastante código, pero nadie puede utilizar un informe completo. Al conectar las piezas aparecen diferencias entre los datos que devuelve el backend y los que necesita la interfaz.",
      "La hipótesis es que organizar el avance únicamente por componentes está retrasando la comprobación de su integración. Para revisarla, elige un informe y pregunta si alguien puede solicitarlo, recibirlo y utilizarlo con los datos esperados. El equipo ha terminado componentes, pero todavía no ha entregado esa capacidad."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "Una capacidad que atraviesa las capas",
    "subtitle": "La unidad de avance es algo que una persona puede hacer.",
    "chip": "Criterio",
    "paragraphs": [
      "Una entrega vertical incluye las partes necesarias para que el usuario complete un recorrido concreto. Puede atravesar interfaz, contrato HTTP, lógica de aplicación, acceso a datos y validación del comportamiento. Es «vertical» porque atraviesa las capas del sistema.",
      "Una entrega puede contener tareas técnicas separadas, pero su cierre depende de que funcionen juntas. Una consulta terminada aporta trabajo útil; el resultado demostrable llega cuando el usuario puede completar el recorrido acordado."
    ],
    "snippet": "Solicitar en la interfaz → autorizar por HTTP → consultar datos\n→ generar el CSV → descargar → importar y comprobar",
    "after": "Este esquema describe una capacidad completa, no obliga a crear una clase nueva por cada paso. Reutiliza las piezas existentes que ya cumplan su responsabilidad."
  },
  {
    "id": "example",
    "label": "3) Ejemplo práctico",
    "title": "Tres entregas que ya se pueden utilizar",
    "subtitle": "Retomamos la exportación de pedidos de la clase anterior.",
    "chip": "Decisión",
    "paragraphs": [
      "La petición completa incluye selección por estado, filtros de fechas y exportación de uno o varios almacenes. El archivo debe conservar el contrato CSV del sistema consumidor. En este ejemplo ficticio acordamos la siguiente división:"
    ],
    "table": {
      "caption": "Capacidad utilizable al cerrar cada entrega",
      "headers": [
        "Entrega",
        "Qué podrá hacer el usuario"
      ],
      "rows": [
        [
          "1 · Un almacén",
          "Un encargado autorizado descarga los pedidos pendientes de preparación de su almacén."
        ],
        [
          "2 · Fechas",
          "El encargado limita esa exportación a un intervalo de fechas."
        ],
        [
          "3 · Varios almacenes",
          "Un supervisor autorizado exporta una selección de varios almacenes."
        ]
      ]
    },
    "after": "Esta división supone que se ha confirmado la utilidad de cada etapa. La primera permite preparar trabajo en un almacén; si el usuario solo puede trabajar con varios almacenes juntos, esa capacidad deberá entrar en la primera entrega. El tamaño del código por sí solo no determina dónde recortar."
  },
  {
    "id": "backend",
    "label": "4) Criterio backend",
    "title": "Completar un recorrido antes de ampliar sus variantes",
    "subtitle": "Cómo se aplica en una aplicación .NET.",
    "chip": "Backend",
    "paragraphs": [
      "La primera entrega podría utilizar el siguiente contrato HTTP. Es una propuesta para el ejemplo, no un endpoint implementado en este repositorio. El servidor determina el almacén permitido según el contexto autorizado del usuario."
    ],
    "snippet": "GET /orders/export?preparationStatus=pending",
    "steps": [
      "La interfaz ofrece la descarga para el encargado.",
      "El endpoint comprueba el acceso y valida la selección recibida.",
      "El servicio consulta los pedidos pendientes del almacén autorizado.",
      "El generador produce el CSV con las columnas y representaciones acordadas.",
      "El usuario recibe el archivo y puede importarlo en el consumidor."
    ],
    "after": "No necesitas construir primero todos los filtros futuros. Sí necesitas completar las condiciones obligatorias de esta entrega: compatibilidad con el entorno Linux acordado, contrato CSV y autorización. Reducir el alcance no permite omitir columnas exigidas ni devolver pedidos de otro almacén. La segunda entrega incorpora el filtro de fechas en interfaz y backend, con su validación; termina cuando el archivo refleja la selección. La tercera amplía el alcance y los permisos correspondientes."
  },
  {
    "id": "qa",
    "label": "5) Mirada de QA",
    "title": "Demostrar el resultado desde el inicio",
    "subtitle": "Las pruebas de componentes y del recorrido completo aportan evidencia distinta.",
    "chip": "QA",
    "paragraphs": [
      "Para la primera etapa, usa datos ficticios: un pedido pendiente y otro preparado del almacén autorizado, y un pedido pendiente de otro almacén. El archivo debe incluir únicamente el primero. Así puedes demostrar la selección y el límite de acceso en la misma descarga."
    ],
    "bullets": [
      "Solicitar la descarga desde la interfaz y comprobar que el archivo recibido contiene los pedidos y valores esperados.",
      "Intentar acceder sin autorización y comprobar que no se entregan datos; manipular una solicitud tampoco debe permitir exportar otro almacén.",
      "Importar el CSV en el consumidor de pruebas y verificar que conserva las filas y valores esperados, además de las columnas obligatorias.",
      "Comprobar la consulta sin coincidencias. Para este ejemplo acordamos un CSV con las cabeceras obligatorias y cero filas de datos, aceptado por el consumidor."
    ],
    "after": "También puedes probar cada componente por separado. La comprobación del recorrido completo detecta diferencias entre ellos: un clic exitoso o una respuesta 200 no demuestran que el informe sea utilizable. Si no tienes acceso al consumidor de pruebas, registra esa limitación; no des por confirmada la compatibilidad. Pregunta al revisar cada entrega: «¿Qué podrá hacer el usuario cuando terminemos esta parte?». «Habrá un repositorio y tres clases» todavía no identifica una capacidad."
  },
  {
    "id": "challenge",
    "label": "6) Mini reto",
    "title": "Una primera entrega para reservas",
    "subtitle": "Recorta una capacidad que puedas demostrar.",
    "chip": "Práctica",
    "paragraphs": [
      "Debes implementar reservas con creación, consulta, cancelación y cambio de fecha. Propón una primera entrega vertical. Describe qué podrá hacer el usuario, qué partes del sistema necesita y cómo demostrarías que funciona. Conserva las reglas y los permisos obligatorios de ese recorrido."
    ]
  },
  {
    "id": "closing",
    "label": "7) Cierre",
    "title": "Recorta el recorrido y completa sus piezas",
    "subtitle": "Una capacidad pequeña, utilizable y comprobable.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: recorta el recorrido, pero conserva las piezas necesarias para terminarlo.",
      "Ya puedes organizar el desarrollo alrededor de capacidades pequeñas que se puedan utilizar y comprobar. Cada entrega permite integrar interfaz, lógica y datos, y obtener evidencia antes de ampliar el comportamiento.",
      "En el día 209, todavía planificado, veremos cómo definir el alcance de una primera versión, eligiendo qué necesita existir para validar la necesidad."
    ]
  }
];

export default function Daily208Client() {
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
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/207";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Requisitos · entregas verticales</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/207"><span className={styles.kbd}>←</span> Día 207</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>16/11/2026</div><div className={styles.badge}>Daily #208 • Production Backend</div><h2 className={styles.title}>Dividir una funcionalidad en entregas verticales</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Entregas</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Recorta una funcionalidad pequeña que atraviese interfaz, lógica y datos y produzca un resultado utilizable.</p></div>
      <nav className={styles.toc} aria-label="Índice">{sections.map((section) => <a key={section.id} href={`#${section.id}`} className={tocLinkClass(section.id)} aria-current={activeSection === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
      {sections.map((section) => <section className={styles.section} id={section.id} key={section.id}><div className={styles.shd}><div><h3>{section.title}</h3><p className={styles.sub}>{section.subtitle}</p></div><span className={styles.chip}>{section.chip}</span></div><div className={styles.sbd}>
        {section.paragraphs.map((paragraph) => <p className={styles.sub} key={paragraph}>{paragraph}</p>)}
        {section.snippet && <pre><code>{section.snippet}</code></pre>}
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
            <p>Una opción, si su utilidad está confirmada: el usuario autorizado crea una reserva para un recurso y una fecha disponibles y recibe su identificador y confirmación.</p>
            <p>Necesita una interfaz para solicitarla, un contrato HTTP, autorización, validación de disponibilidad, lógica de creación, persistencia y una respuesta que la interfaz muestre. Consulta, cancelación y cambio de fecha pueden incorporarse después si no son indispensables para ese primer uso.</p>
            <p>Demuestra el recorrido creando una reserva con datos ficticios, comprobando que quedó guardada para el usuario, recurso y fecha esperados y que la confirmación corresponde a ese registro. Comprueba también el rechazo de una solicitud sin permiso o sin disponibilidad, sin crear una reserva inválida.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/207">Día 207: restricciones y preferencias</Link><Link className={styles.pill} href="/daily/203">Día 203: definir un caso de uso</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/207"><span className={styles.kbd}>←</span> Día 207</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
