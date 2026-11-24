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
    "title": "La conversación gira alrededor de preferencias",
    "subtitle": "Exportar durante la petición o ejecutar una tarea en segundo plano.",
    "chip": "Síntoma",
    "paragraphs": [
      "Debes implementar una exportación de pedidos. Una persona propone generar el archivo durante la petición HTTP. Otra propone una tarea en segundo plano.",
      "Todavía desconocen cuánto tarda la exportación con el volumen esperado. Antes de construir cualquiera de las soluciones, puedes investigar la duda que condiciona la decisión.",
      "La hipótesis por comprobar es que el recorrido completo cabe dentro del tiempo y la memoria disponibles para una petición. Este ejemplo es ilustrativo; aquí no presentamos mediciones de un sistema real."
    ]
  },
  {
    "id": "idea",
    "label": "2) La idea clave",
    "title": "Una investigación acotada para decidir",
    "subtitle": "El resultado principal de un spike es conocimiento útil.",
    "chip": "Criterio",
    "paragraphs": [
      "Un spike es una investigación acotada destinada a reducir una incertidumbre. Puede incluir lectura de documentación, un experimento, una consulta o un prototipo pequeño.",
      "«Investigar exportaciones» es demasiado amplio. Una pregunta útil sería: «¿Podemos completar la exportación esperada dentro del tiempo y la memoria disponibles durante una petición?»."
    ],
    "table": {
      "caption": "Cinco elementos para definir un spike",
      "headers": [
        "Elemento",
        "Pregunta"
      ],
      "rows": [
        [
          "Incertidumbre",
          "¿Qué desconocemos?"
        ],
        [
          "Decisión",
          "¿Qué elección depende de la respuesta?"
        ],
        [
          "Comprobación",
          "¿Cómo obtendremos evidencia?"
        ],
        [
          "Límite",
          "¿Cuánto tiempo dedicaremos?"
        ],
        [
          "Resultado",
          "¿Qué conclusión debemos dejar registrada?"
        ]
      ]
    }
  },
  {
    "id": "experiment",
    "label": "3) Ejemplo práctico",
    "title": "Una pregunta, dos condiciones de carga",
    "subtitle": "Condiciones ilustrativas acordadas por el equipo.",
    "chip": "Comprobación",
    "paragraphs": [
      "La decisión pendiente es cómo ejecutar la exportación. Supongamos que el equipo acuerda estas condiciones:"
    ],
    "bullets": [
      "Exportar hasta cien mil pedidos con las columnas previstas.",
      "Completar la respuesta en cinco segundos como máximo.",
      "Mantener el proceso dentro de un límite total de memoria de 512 MB.",
      "Soportar dos exportaciones simultáneas."
    ],
    "after": "Definimos el spike: durante un máximo de sesenta minutos, probaremos una implementación mínima con datos representativos en el entorno acordado. Mediremos duración y memoria con una exportación y con dos simultáneas. Esos sesenta minutos corresponden a una posible investigación de trabajo; esta clase sigue siendo una lectura de cinco minutos."
  },
  {
    "id": "backend",
    "label": "4) Criterio backend",
    "title": "Medir el recorrido que condiciona la decisión",
    "subtitle": "Cómo se aplica en .NET, en un entorno de pruebas.",
    "chip": "Backend",
    "paragraphs": [
      "Podrías preparar un endpoint temporal de ASP.NET Core con la consulta prevista, el generador de CSV candidato y una respuesta descargable. El experimento necesita recorrer consulta, generación y transferencia del archivo; una pantalla terminada y todos los filtros futuros pueden esperar.",
      "Los datos sintéticos deben parecerse al escenario esperado: cantidad de columnas, longitudes de texto y relaciones consultadas. Generar cien mil filas con un único número podría ocultar costes presentes en la exportación completa."
    ],
    "snippet": "Datos representativos → consulta → generación CSV\n→ transferencia completa → validar el archivo\n\nComparar: una exportación / dos simultáneas",
    "bullets": [
      "Medir desde que el cliente de pruebas inicia cada solicitud hasta recibir el archivo completo. Cronometrar solo la consulta deja fuera generación y transferencia.",
      "Observar el pico de memoria total del proceso durante cada ejecución, incluida su memoria de partida. Dos solicitudes comparten ese proceso; la memoria asignada por una sola petición no equivale al consumo total.",
      "Registrar recursos del entorno, versiones, configuración, datos y estado de caché. Repetir los casos dentro del tiempo disponible y conservar resultados individuales, errores y timeouts."
    ],
    "after": "También debes comprobar que el archivo contiene los datos esperados. Una exportación rápida que omite registros no responde a la pregunta planteada. Esta investigación breve permite decidir el siguiente paso; su evidencia queda limitada al entorno y las ejecuciones documentadas."
  },
  {
    "id": "decision",
    "label": "5) Cerrar el spike",
    "title": "Separar lo observado de la siguiente propuesta",
    "subtitle": "Este resultado es hipotético.",
    "chip": "Decisión",
    "paragraphs": [
      "Imagina que una exportación cumple ambos límites. Con dos simultáneas, la duración supera cinco segundos.",
      "La conclusión sería: «No proponemos habilitar dos exportaciones concurrentes con esta implementación. El siguiente paso es evaluar limitar la concurrencia o procesar las solicitudes en segundo plano».",
      "Así quedan registrados lo observado, el límite encontrado y la decisión o investigación siguiente. Todavía no demuestra que una tarea en segundo plano resolverá el rendimiento: esa alternativa también tiene costes y condiciones que evaluar.",
      "Si termina el tiempo sin una respuesta suficiente, registra qué averiguaste, qué bloqueó la comprobación y qué pregunta concreta queda pendiente. Ampliar la investigación requiere una decisión consciente."
    ]
  },
  {
    "id": "qa",
    "label": "6) Mirada de QA",
    "title": "La evidencia debe responder la pregunta correcta",
    "subtitle": "Diseña también la condición que podría invalidar la propuesta.",
    "chip": "QA",
    "paragraphs": [
      "QA puede ayudar a elegir entradas representativas y evitar que una ejecución aparentemente exitosa oculte un resultado incompleto."
    ],
    "bullets": [
      "Comprobar el número de pedidos, los identificadores esperados y los valores de columnas frente al conjunto de prueba; detectar omisiones y duplicados.",
      "Leer el CSV con un lector compatible y verificar textos con comas, comillas y saltos de línea. Contar líneas de texto no equivale siempre a contar pedidos.",
      "Incluir dos exportaciones realmente solapadas y validar ambos archivos, sus duraciones y la memoria compartida. El caso simultáneo podría descartar la propuesta.",
      "Registrar entorno, configuración y límites de la evidencia para que otra persona pueda interpretar o repetir la comprobación."
    ],
    "after": "El código exploratorio necesita revisión antes de incorporarse al producto: puede carecer de aspectos necesarios para una entrega completa. El endpoint temporal conserva los controles de acceso del entorno de pruebas y utiliza datos ficticios."
  },
  {
    "id": "challenge",
    "label": "7) Mini reto",
    "title": "¿La biblioteca puede procesar estos archivos?",
    "subtitle": "Convierte una duda amplia en una comprobación concreta.",
    "chip": "Práctica",
    "paragraphs": [
      "El equipo desconoce si una biblioteca puede procesar los archivos de sus clientes. Define un spike con una pregunta concreta, muestras necesarias, límite de tiempo y resultado esperado de la investigación."
    ]
  },
  {
    "id": "closing",
    "label": "8) Cierre",
    "title": "Una conclusión que permita avanzar",
    "subtitle": "Investigar sin convertir la duda en una tarea indefinida.",
    "chip": "Aprendizaje",
    "paragraphs": [
      "Regla mental: una duda concreta, una comprobación acotada y una conclusión que permita avanzar.",
      "Ya puedes investigar una incertidumbre antes de comprometerte con una solución. Deja explícito qué aprendiste y hasta dónde permite decidir la evidencia.",
      "En el día 212 veremos cómo estimar haciendo visibles los supuestos y las incertidumbres."
    ]
  }
];

export default function Daily211Client() {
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
      if (event.key.toLowerCase() === "p") window.location.href = "/daily/209";
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const tocLinkClass = useMemo(() => (id: string) => `${styles.tocLink} ${activeSection === id ? styles.active : ""}`, [activeSection]);

  return <div className={styles.page}>
    <header className={styles.topbar}><div className={styles.topbarInner}>
      <div className={styles.brand}><div className={styles.logo} aria-hidden="true" /><div><h1>Daily Backend</h1><div className={styles.brandSub}>Decisiones · investigación técnica</div></div></div>
      <nav className={styles.nav} aria-label="Navegación"><Link className={styles.pill} href="/daily">Archivo</Link><Link className={styles.pill} href="/calendar">Calendario</Link></nav>
      <div className={styles.actions}><Link className={styles.btn} href="/daily/209"><span className={styles.kbd}>←</span> Día 209 (anterior disponible)</Link><Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link></div>
    </div></header>
    <main className={styles.container}><div className={styles.grid}><article className={styles.card}><div className={styles.bd}>
      <div className={styles.dailyHero}><div className={styles.createdAt}>20/11/2026</div><div className={styles.badge}>Daily #211 • Production Backend</div><h2 className={styles.title}>Investigar una incertidumbre con un spike</h2><div className={styles.meta} aria-label="Metadatos"><span className={`${styles.chip} ${styles.chipOk}`}>5 min</span><span className={styles.chip}>Nivel: intermedio</span><span className={`${styles.chip} ${styles.chipPro}`}>Spike</span><span className={styles.chip}>.NET</span><span className={styles.chip}>QA</span></div><p className={styles.lead}>Convierte una duda técnica en una exploración breve con evidencia suficiente para decidir el siguiente paso.</p></div>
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
        {section.after && <p className={styles.sub}>{section.after}</p>}
        {section.id === "challenge" && <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p>Pregunta: ¿la biblioteca candidata lee las columnas necesarias de los CSV acordados sin perder registros ni alterar caracteres o importes?</p>
            <p>En un máximo ilustrativo de 45 minutos, probaríamos muestras sintéticas con estructura representativa: el tamaño máximo esperado, campos vacíos, acentos, comillas y separadores dentro del texto. Añadiríamos un archivo mal formado para observar cómo informa el fallo.</p>
            <p>Compararíamos los registros y valores leídos con los resultados esperados. El cierre dejaría versión y configuración, casos compatibles, fallos y límites; permitiría decidir si continuar con la biblioteca, descartarla o investigar una incompatibilidad concreta. Si falta el tamaño máximo esperado, ese supuesto debe quedar pendiente antes de afirmar compatibilidad.</p>
          </div>
        </details>}
      </div></section>)}
      <div className={styles.relatedLinks}><Link className={styles.pill} href="/daily/212">Día 212: estimar con supuestos visibles</Link><Link className={styles.pill} href="/daily/206">Día 206: rendimiento medible</Link><Link className={styles.pill} href="/daily/199">Día 199: reproducción mínima</Link></div>
      <div className={styles.footerNav}><Link className={styles.btn} href="/daily/209"><span className={styles.kbd}>←</span> Día 209 (anterior disponible)</Link><Link className={styles.btn} href="/daily">Ver archivo</Link><Link className={styles.btn} href="/calendar">Ver calendario</Link></div>
    </div></article></div></main>
  </div>;
}
