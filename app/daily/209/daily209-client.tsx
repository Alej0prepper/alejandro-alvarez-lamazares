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
    "title": "La lista de ideas retrasa el primer uso",
    "subtitle": "Una aplicación para reservar salas.",
    "chip": "Síntoma",
    "paragraphs": [
      "Debes construir una aplicación para reservar salas. La lista de ideas crece rápidamente: consultar disponibilidad, crear y cancelar reservas, recibir correos y recordatorios, programar reuniones recurrentes, añadir participantes y mostrar estadísticas de ocupación.",
      "Todas pueden aportar valor. Sin embargo, desarrollar la lista completa retrasa el momento en que alguien puede utilizar el sistema. ¿Cuál es la versión más pequeña que permite resolver la necesidad y comprobar que resulta útil?",
      "En este ejemplo ficticio, la hipótesis es que podemos comprobar la utilidad con un recorrido acotado. Para revisarla necesitamos acordar qué podrán hacer los participantes y qué observaremos durante su uso."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "Un objetivo y una incertidumbre",
    "subtitle": "El alcance nace de lo que necesitamos comprobar.",
    "chip": "Criterio",
    "paragraphs": [
      "El alcance de una primera versión debe partir de un objetivo concreto y una incertidumbre que quieras resolver. Para nuestro ejemplo: «Queremos comprobar si los trabajadores pueden consultar disponibilidad y reservar una sala sin pedir ayuda al encargado».",
      "Una primera versión puede limitar usuarios, salas o modalidades de reserva. Dentro de ese límite, debe permitir completar el recorrido acordado.",
      "La clase anterior nos enseñó a dividir funcionalidades en entregas verticales. Hoy decidimos cuáles de esas entregas necesitamos reunir para poner una primera versión en uso."
    ],
    "snippet": "Objetivo → recorrido necesario → límites del piloto\n→ uso real → evidencia para revisar el alcance"
  },
  {
    "id": "example",
    "label": "3) Ejemplo práctico",
    "title": "Una oficina, una sala, reservas de una hora",
    "subtitle": "Supongamos que acordamos estos límites para el piloto.",
    "chip": "Decisión",
    "paragraphs": [
      "Seleccionamos las capacidades según su relación con el objetivo. El piloto utilizará reservas individuales."
    ],
    "table": {
      "caption": "Alcance propuesto para el piloto de reservas",
      "headers": [
        "Capacidad",
        "Decisión",
        "Motivo"
      ],
      "rows": [
        [
          "Consultar horarios disponibles",
          "Incluir",
          "Permite elegir cuándo reservar."
        ],
        [
          "Crear una reserva",
          "Incluir",
          "Completa el objetivo principal."
        ],
        [
          "Consultar la reserva creada",
          "Incluir",
          "Permite confirmar y recuperar el resultado."
        ],
        [
          "Evitar reservas superpuestas",
          "Incluir",
          "Mantiene la disponibilidad coherente."
        ],
        [
          "Enviar recordatorios",
          "Posponer",
          "El piloto puede funcionar sin ellos."
        ],
        [
          "Reservas recurrentes",
          "Posponer",
          "El piloto utilizará reservas individuales."
        ],
        [
          "Estadísticas de ocupación",
          "Posponer",
          "No son necesarias para completar una reserva."
        ]
      ]
    },
    "after": "También debemos decidir cómo gestionar cancelaciones. Podríamos acordar que el encargado las realice mediante un procedimiento existente. Esa limitación debe quedar explícita y ser aceptable para quienes participan. Si necesitan cancelar frecuentemente sin asistencia, la cancelación pasaría al alcance inicial. Una funcionalidad es prescindible solo cuando su ausencia permite mantener el objetivo acordado."
  },
  {
    "id": "backend",
    "label": "4) Criterio backend",
    "title": "Reducir variantes conservando las reglas esenciales",
    "subtitle": "Cómo se aplica en una aplicación .NET.",
    "chip": "Backend",
    "paragraphs": [
      "La primera versión podría necesitar estos contratos HTTP. Son una propuesta para el ejemplo; este repositorio publica la clase, no implementa una API de reservas."
    ],
    "snippet": "GET /rooms/1/availability?date=2026-11-20\nPOST /reservations\nGET /reservations/{id}",
    "bullets": [
      "Validar el horario y la duración acordada de una hora.",
      "Identificar al usuario y comprobar sus permisos para crear y consultar la reserva.",
      "Conservar la reserva y permitir recuperar su confirmación.",
      "Resolver los intentos de ocupar el mismo intervalo sin confirmar reservas superpuestas."
    ],
    "after": "Todavía no necesitamos implementar recurrencias ni un generador de estadísticas. Limitar el piloto a una sala reduce el alcance del producto; las reglas esenciales siguen siendo obligatorias. Dos personas no deben obtener una reserva confirmada para el mismo horario."
  },
  {
    "id": "evidence",
    "label": "5) Comprobar la utilidad",
    "title": "Definir la observación antes del piloto",
    "subtitle": "El uso aporta evidencia sobre la necesidad.",
    "chip": "Comprobación",
    "paragraphs": [
      "Acordamos esta observación antes de empezar: «Durante cinco jornadas, los participantes intentarán consultar y reservar sin ayuda. Registraremos los intentos, cuántos terminan con una reserva confirmada y cuáles requieren intervención del encargado».",
      "Estos datos permiten investigar si las personas entienden el recorrido, dónde necesitan asistencia y si el resultado les permite organizar su trabajo. Conviene distinguir la ayuda para completar la reserva de una cancelación asistida prevista en el alcance.",
      "Que los endpoints respondan correctamente aporta evidencia técnica. El uso del piloto aporta evidencia sobre la necesidad que pretendíamos resolver. El ejemplo propone qué observar; todavía no presenta resultados ni demuestra que la primera versión sea suficiente."
    ]
  },
  {
    "id": "qa",
    "label": "6) Mirada de QA",
    "title": "Cumplir lo acordado y comprobar si alcanza",
    "subtitle": "Son dos preguntas que necesitan evidencias distintas.",
    "chip": "QA",
    "paragraphs": [
      "Conviene separar dos preguntas: «¿La versión cumple su comportamiento acordado?» y «¿Ese comportamiento resulta suficiente para los usuarios del piloto?». Una limitación documentada puede revelar que necesitamos ampliar el alcance. Un defecto demuestra que la implementación incumple lo acordado."
    ],
    "table": {
      "caption": "Interpretar lo que descubrimos durante el piloto",
      "headers": [
        "Situación",
        "Qué significa"
      ],
      "rows": [
        [
          "No hay recordatorios.",
          "Limitación prevista."
        ],
        [
          "Se confirman dos reservas superpuestas.",
          "Defecto: incumple una regla esencial."
        ],
        [
          "Nadie puede trabajar sin reservas recurrentes.",
          "Cuestiona la suficiencia del alcance elegido."
        ]
      ]
    },
    "bullets": [
      "Crear una reserva con datos ficticios y consultar su identificador: deben coincidir sala, usuario, horario y confirmación con lo guardado.",
      "Intentar reservar el mismo intervalo desde dos solicitudes simultáneas: solo una reserva debe quedar confirmada y persistida; la otra debe informar que el intervalo ya no está disponible.",
      "Enviar un horario inválido o actuar sin permiso y comprobar que no se crea ni se revela una reserva indebidamente."
    ],
    "after": "La navegación o un clic exitoso no demuestran estos resultados. Las comprobaciones técnicas validan el comportamiento acordado; los intentos y las intervenciones registrados durante el piloto ayudan a revisar su suficiencia."
  },
  {
    "id": "challenge",
    "label": "7) Mini reto",
    "title": "Saber cuánto gastó una persona durante la semana",
    "subtitle": "Elegir el alcance según el objetivo.",
    "chip": "Práctica",
    "paragraphs": [
      "Una aplicación permitirá registrar gastos, adjuntar comprobantes, crear presupuestos y mostrar gráficos. Define una primera versión para comprobar si ayuda a una persona a saber cuánto gastó durante la semana. Indica qué incluirías y qué observarías al utilizarla."
    ]
  },
  {
    "id": "closing",
    "label": "8) Cierre",
    "title": "Lo necesario para completar el objetivo",
    "subtitle": "Un alcance que permite aprender del uso.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: incluye lo necesario para completar el objetivo y obtener evidencia de su utilidad.",
      "Ya puedes delimitar una primera versión alrededor de un objetivo y una comprobación concreta. Haz explícitas sus limitaciones y revisa el alcance con lo que descubras al utilizarla.",
      "En el día 210, todavía planificado, aprenderemos a priorizar tareas por impacto y riesgo."
    ]
  }
];

export default function Daily209Client() {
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
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/208";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Requisitos · primera versión</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/208"><span className={styles.kbd}>←</span> Día 208</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>18/11/2026</div><div className={styles.badge}>Daily #209 • Production Backend</div><h2 className={styles.title}>Definir el alcance de una primera versión</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Alcance</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Elige qué comportamiento debe existir para validar una necesidad y qué puede incorporarse después.</p></div>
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
            <p>Una opción: una persona registra gastos con fecha e importe y consulta el total de la semana junto con sus movimientos. Acordamos una sola moneda y qué días delimitan la semana; puede corregir una entrada equivocada para conservar un total útil.</p>
            <p>Comprobantes, presupuestos y gráficos pueden esperar si su ausencia permite conocer el gasto semanal. Verifica el total con importes conocidos y comprueba que los gastos de otra semana quedan fuera.</p>
            <p>Durante una semana, observa si la persona registra sus gastos, encuentra el total sin ayuda y lo utiliza para responder cuánto gastó. Registra omisiones e intervenciones necesarias; un cálculo correcto por sí solo no demuestra que la herramienta resuelva su necesidad.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/208">Día 208: entregas verticales</Link><Link className={styles.pill} href="/daily/203">Día 203: definir un caso de uso</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/208"><span className={styles.kbd}>←</span> Día 208</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
