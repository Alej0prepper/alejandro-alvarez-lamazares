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
  steps?: string[];
  bullets?: string[];
  snippet?: string;
  after?: string;
};

const sections: LessonSection[] = [
  {
    "id": "symptom",
    "label": "1) El problema",
    "title": "Una pantalla deja preguntas abiertas",
    "subtitle": "La necesidad debe convertirse en un comportamiento que podamos desarrollar y probar.",
    "chip": "Necesidad",
    "paragraphs": [
      "En la clase anterior descubrimos la necesidad detrás de una exportación: «El encargado del almacén necesita identificar los pedidos pagados que todavía están pendientes de preparación». Ahora debemos describir cómo participa el sistema y qué resultado demuestra que el encargado consiguió su objetivo.",
      "Escribir «crear una pantalla con filtros» deja preguntas abiertas: ¿quién puede utilizarla?, ¿qué pedidos deben aparecer?, ¿qué ocurre cuando no hay resultados?, ¿consultar la lista modifica los pedidos? Un caso de uso ayuda a ordenar esas respuestas."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "Actor, objetivo y resultado",
    "subtitle": "Describe para qué se utiliza el sistema.",
    "chip": "Caso de uso",
    "paragraphs": [
      "Un caso de uso describe cómo un actor utiliza el sistema para alcanzar un objetivo concreto. El actor representa un papel: cliente, encargado de almacén, administrador o incluso otro sistema.",
      "El objetivo expresa algo que ese actor necesita conseguir. Para nombrarlo, utiliza un verbo y un resultado: «Consultar pedidos pendientes de preparación», «Cancelar una reserva» o «Registrar la recepción de mercancía». «Abrir una ventana» describe una interacción; todavía falta explicar para qué sirve."
    ]
  },
  {
    "id": "example",
    "label": "3) Ejemplo práctico",
    "title": "Consultar pedidos pendientes de preparación",
    "subtitle": "Comportamiento acordado para este ejemplo ficticio.",
    "chip": "Flujo",
    "paragraphs": [
      "Actor: encargado de almacén. Objetivo: identificar qué pedidos puede comenzar a preparar. Condiciones previas: el encargado inició sesión y tiene permiso para consultar esos pedidos."
    ],
    "steps": [
      "El encargado solicita los pedidos pendientes de preparación.",
      "El sistema selecciona los pedidos pagados cuyo estado de preparación es pendiente.",
      "El sistema devuelve su identificador, fecha y productos con cantidades.",
      "El encargado consulta el resultado."
    ],
    "after": "Resultado: el encargado obtiene la selección correspondiente a esa consulta. Los estados de los pedidos permanecen iguales."
  },
  {
    "id": "alternatives",
    "label": "4) Alternativas y límites",
    "title": "Consultar conserva los estados",
    "subtitle": "Define también qué sucede fuera del flujo principal.",
    "chip": "Decisión",
    "paragraphs": [
      "Si no existen coincidencias, el sistema devuelve una lista vacía. Si el usuario carece del permiso necesario, el sistema rechaza el acceso.",
      "Consultar pedidos pendientes no los asigna ni los marca como preparados. Esas acciones tendrían objetivos y reglas propios. Haber recibido una selección tampoco confirma que los pedidos ya estén preparados."
    ]
  },
  {
    "id": "backend",
    "label": "5) Cómo se aplica en .NET",
    "title": "El objetivo orienta la distribución del trabajo",
    "subtitle": "La interfaz concreta puede cambiar; las reglas siguen siendo útiles.",
    "chip": "Backend",
    "paragraphs": [
      "En una API .NET, este caso puede orientar la distribución del trabajo: el endpoint recibe la solicitud y aplica la autorización correspondiente; un servicio de aplicación coordina la consulta; el acceso a datos selecciona los pedidos que cumplen ambas condiciones; la respuesta contiene los datos necesarios para preparar el trabajo.",
      "Un contrato posible, retomando la clase anterior, sería el siguiente. Es una propuesta HTTP del ejemplo, no un endpoint implementado en este repositorio."
    ],
    "snippet": "GET /orders?paymentStatus=paid&preparationStatus=pending",
    "after": "El caso de uso también podría ejecutarse desde otra interfaz. Su objetivo y sus reglas siguen siendo útiles aunque cambien la pantalla o la ruta HTTP. Un caso de uso puede requerir varias interacciones; no tiene por qué corresponder exactamente a un endpoint."
  },
  {
    "id": "qa",
    "label": "6) Mirada de QA",
    "title": "Comprueba información y efectos",
    "subtitle": "La descripción permite derivar comprobaciones concretas.",
    "chip": "QA",
    "paragraphs": [
      "Con datos ficticios de prueba, comprueba que la selección respeta ambas condiciones. El resultado esperado del ejemplo es:"
    ],
    "bullets": [
      "Una lista vacía se presenta como un resultado válido.",
      "Un usuario sin permiso no obtiene los datos.",
      "Consultar el listado no cambia los estados: compara los valores antes y después de la operación.",
      "La respuesta contiene identificador, fecha y productos con cantidades, suficientes para el objetivo acordado."
    ],
    "after": "Un 200 OK confirma una respuesta HTTP satisfactoria. Para validar el caso de uso también necesitas comprobar qué información recibió el actor y qué efectos produjo la operación."
  },
  {
    "id": "challenge",
    "label": "7) Mini reto",
    "title": "Del botón al objetivo de cancelar",
    "subtitle": "Transforma una petición en un caso de uso breve.",
    "chip": "Práctica",
    "paragraphs": [
      "Recibes esta petición: «Pon un botón para cancelar reservas». Define actor, objetivo, una condición previa y el resultado esperado. Señala una regla que todavía necesites aclarar."
    ]
  },
  {
    "id": "closing",
    "label": "8) Cierre",
    "title": "Reconocer que el objetivo se consiguió",
    "subtitle": "Una descripción que desarrollo y QA puedan discutir.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: define quién quiere conseguir qué y cómo reconocerás que lo consiguió.",
      "Ya puedes pasar de una necesidad a una descripción del comportamiento: actor, objetivo, condiciones previas, flujo, resultado y alternativas. Esa descripción permite discutir la consulta sin decidir todavía todos los detalles de su interfaz.",
      "En el día 204, todavía planificado, convertiremos ese comportamiento en criterios de aceptación verificables."
    ]
  }
];

export default function Daily203Client() {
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
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/202";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Requisitos · definir un caso de uso</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/202"><span className={styles.kbd}>←</span> Día 202</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>02/11/2026</div><div className={styles.badge}>Daily #203 • Production Backend</div><h2 className={styles.title}>Definir un caso de uso desde el objetivo del usuario</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Caso de uso</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Describe quién necesita conseguir algo, cómo participa el sistema y qué resultado demuestra que lo consiguió.</p></div>
      <nav className={styles.toc} aria-label="Índice">{sections.map((section) => <a key={section.id} href={`#${section.id}`} className={tocLinkClass(section.id)} aria-current={activeSection === section.id ? "location" : undefined}>{section.label}</a>)}</nav>
      {sections.map((section) => <section className={styles.section} id={section.id} key={section.id}><div className={styles.shd}><div><h3>{section.title}</h3><p className={styles.sub}>{section.subtitle}</p></div><span className={styles.chip}>{section.chip}</span></div><div className={styles.sbd}>
        {section.paragraphs.map((paragraph) => <p className={styles.sub} key={paragraph}>{paragraph}</p>)}
        {section.snippet && <pre><code>{section.snippet}</code></pre>}
        {section.id === "idea" && <table className={styles.sub}>
          <caption>Elementos de una descripción breve</caption>
          <thead><tr><th scope="col">Elemento</th><th scope="col">Qué explica</th></tr></thead>
          <tbody>
            <tr><th scope="row">Actor</th><td>Quién persigue el objetivo.</td></tr>
            <tr><th scope="row">Objetivo</th><td>Qué necesita conseguir.</td></tr>
            <tr><th scope="row">Condiciones previas</th><td>Qué debe cumplirse para comenzar.</td></tr>
            <tr><th scope="row">Flujo principal</th><td>Cómo colaboran actor y sistema.</td></tr>
            <tr><th scope="row">Resultado</th><td>Qué queda confirmado al terminar.</td></tr>
            <tr><th scope="row">Alternativas</th><td>Qué ocurre ante otras situaciones relevantes.</td></tr>
          </tbody>
        </table>}
        {section.steps && <ol className={styles.bullets}>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
        {section.id === "qa" && <table className={styles.sub}>
          <caption>Pedidos que deben aparecer en la consulta</caption>
          <thead><tr><th scope="col">Pago</th><th scope="col">Preparación</th><th scope="col">¿Debe aparecer?</th></tr></thead>
          <tbody>
            <tr><td>Pagado</td><td>Pendiente</td><td>Sí</td></tr>
            <tr><td>Pendiente</td><td>Pendiente</td><td>No</td></tr>
            <tr><td>Pagado</td><td>Preparado</td><td>No</td></tr>
          </tbody>
        </table>}
        {section.bullets && <ul className={styles.bullets}>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        {section.after && <p className={styles.sub}>{section.after}</p>}
        {section.id === "challenge" && <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p>Propuesta por confirmar: actor, cliente titular de la reserva; objetivo, cancelar su reserva; condición previa, el cliente inició sesión y tiene permiso para cancelarla.</p>
            <p>Resultado esperado: la reserva queda cancelada y el cliente recibe la confirmación.</p>
            <p>Regla pendiente de aclarar: ¿hasta qué momento se permite cancelar? El botón, los permisos y las pruebas dependerán de la regla acordada.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/202">Día 202: separar problema y solución</Link><Link className={styles.pill} href="/daily/9">Día 9: contratos en API</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/202"><span className={styles.kbd}>←</span> Día 202</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
