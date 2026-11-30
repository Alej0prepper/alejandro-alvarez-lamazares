"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/212";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  content: ReactNode;
};

type EvidenceTableProps = {
  caption: string;
  headers: [string, string];
  rows: [string, string][];
};

function EvidenceTable({ caption, headers, rows }: EvidenceTableProps) {
  return (
    <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left`}>
      <caption>{caption}</caption>
      <thead>
        <tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(([label, description]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const sections: LessonSection[] = [
  {
    id: "symptom",
    label: "1) El problema",
    title: "La tarea se cerró antes de comprobar el resultado",
    subtitle: "El equipo usaba varias definiciones de «terminado».",
    chip: "Síntoma",
    content: (
      <>
        <blockquote className={styles.quote}>«La cancelación de reservas ya está terminada».</blockquote>
        <p className={styles.sub}>QA intenta probarla y descubre que el cambio todavía está pendiente de integración. Después del despliegue, surge una duda más: falta verificar si cancelar libera el horario.</p>
        <p className={styles.sub}>Código escrito, cambio integrado, versión desplegada y comportamiento comprobado son hitos distintos. Sin un acuerdo, una tarea puede parecer cerrada cuando todavía requiere trabajo esencial.</p>
      </>
    ),
  },
  {
    id: "idea",
    label: "2) La idea clave",
    title: "Un acuerdo que se pueda comprobar",
    subtitle: "El equipo define qué debe ser cierto al cerrar la entrega.",
    chip: "Criterio",
    content: (
      <>
        <blockquote className={styles.quote}>¿Qué debe ser cierto y qué evidencia tendremos antes de cerrar esta entrega?</blockquote>
        <EvidenceTable
          caption="Dos niveles del acuerdo"
          headers={["Nivel", "Qué establece"]}
          rows={[
            ["Criterios de aceptación", "El comportamiento específico que debe cumplir la funcionalidad. Por ejemplo, cancelar una reserva libera el horario."],
            ["Condiciones de cierre del equipo", "La revisión, integración y validación requeridas para completar la entrega. Pueden aplicarse a muchas tareas."],
          ]}
        />
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo práctico",
    title: "Qué debe quedar demostrado al cancelar",
    subtitle: "Retomamos la cancelación de reservas del día 212.",
    chip: "Evidencia",
    content: (
      <>
        <p className={styles.sub}>Acordamos cuatro criterios de aceptación para el ejemplo:</p>
        <ul className={`${styles.bullets} list-disc`}>
          <li>El usuario autorizado puede cancelar una reserva confirmada antes de su inicio.</li>
          <li>La cancelación queda persistida.</li>
          <li>El horario vuelve a estar disponible.</li>
          <li>Un intento rechazado conserva el estado anterior.</li>
        </ul>
        <EvidenceTable
          caption="Evidencia para cerrar la entrega"
          headers={["Condición", "Evidencia esperada"]}
          rows={[
            ["Comportamiento implementado", "Los escenarios de aceptación producen los resultados acordados."],
            ["Cambio revisado e integrado", "El PR está aprobado e incorporado a la rama correspondiente."],
            ["Validación automatizada completada", "Pasan las comprobaciones requeridas para el cambio."],
            ["Versión disponible para verificar", "El identificador de la versión en pruebas corresponde a una versión que contiene el cambio."],
            ["Recorrido comprobado", "El resultado registrado muestra la cancelación y la disponibilidad posterior del horario en ese entorno."],
          ]}
        />
        <p className={styles.sub}>En este ejemplo se acuerda cerrar en el entorno de pruebas. La publicación en producción es un paso posterior del proceso.</p>
      </>
    ),
  },
  {
    id: "backend",
    label: "4) Criterio backend",
    title: "Comprobar los efectos de la petición",
    subtitle: "El contrato en .NET incluye el estado persistido y la disponibilidad.",
    chip: "Backend",
    content: (
      <>
        <p className={styles.sub}>En una API de ASP.NET Core, el contrato de este ejemplo empieza con esta petición:</p>
        <pre><code>{"POST /reservations/{id}/cancel"}</code></pre>
        <ol className={`${styles.bullets} list-decimal`}>
          <li>Prepara una reserva confirmada que todavía no ha empezado. Comprueba que su horario está ocupado.</li>
          <li>Envía la petición como usuario autorizado y verifica la respuesta prevista por el contrato.</li>
          <li>Consulta la reserva de nuevo y comprueba que su estado persistido es cancelado.</li>
          <li>Consulta la disponibilidad y verifica que ofrece el mismo horario.</li>
        </ol>
        <p className={styles.sub}>Prepara también una reserva cuyo horario ya empezó. Comprueba que la API rechaza la cancelación según el contrato y que una consulta posterior conserva el estado de la reserva.</p>
        <p className={styles.sub}>Una respuesta exitosa verifica parte del contrato. Una suite verde aporta evidencia sobre sus escenarios y aserciones. Si falta la comprobación de disponibilidad, la liberación del horario sigue pendiente de validación.</p>
      </>
    ),
  },
  {
    id: "qa",
    label: "5) Mirada de QA",
    title: "Acordar la evidencia antes de empezar",
    subtitle: "Cada comprobación necesita un resultado esperado.",
    chip: "QA",
    content: (
      <>
        <ul className={`${styles.bullets} list-disc`}>
          <li>Convierte expresiones vagas en resultados observables.</li>
          <li>Identifica efectos que atraviesan varios componentes, como la cancelación y la consulta de disponibilidad.</li>
          <li>Define los datos y el entorno necesarios para reproducir cada escenario.</li>
          <li>Relaciona cada comprobación con su resultado esperado y registra la versión que se verificó.</li>
        </ul>
        <p className={styles.sub}>Si el horario sigue ocupado después de cancelar, hay un criterio obligatorio sin cumplir. El equipo debe resolverlo o renegociar el acuerdo explícitamente. Si alguien pide una notificación que quedó fuera del alcance, puede documentarla y planificarla como trabajo nuevo.</p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "6) Mini reto",
    title: "Definir el cierre de una exportación",
    subtitle: "La tarea dice «Añadir exportación de pedidos».",
    chip: "Práctica",
    content: (
      <>
        <p className={styles.sub}>Define tres criterios de aceptación y tres condiciones de cierre. Indica qué evidencia utilizarías para comprobar que el archivo contiene todos los pedidos correspondientes.</p>
        <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p><strong>Criterios de aceptación</strong></p>
            <ol className="list-decimal pl-5">
              <li>Un usuario autorizado puede descargar un CSV para el intervalo seleccionado.</li>
              <li>El CSV contiene una fila por pedido del intervalo y excluye los pedidos de otras fechas.</li>
              <li>Cada fila contiene el identificador, la fecha y el importe del pedido.</li>
            </ol>
            <p><strong>Condiciones de cierre</strong></p>
            <ol className="list-decimal pl-5">
              <li>El PR está aprobado e integrado.</li>
              <li>Pasan las pruebas requeridas, incluidas las de filtro y contenido del archivo.</li>
              <li>Se registra el resultado de la descarga en la versión disponible en pruebas.</li>
            </ol>
            <p>Para demostrar que el archivo está completo, prepara pedidos conocidos dentro y fuera del intervalo. Lee el CSV y compara sus identificadores, incluidas sus repeticiones, con la lista esperada. Un conteo correcto podría ocultar un pedido omitido y otro duplicado.</p>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "7) Cierre",
    title: "Cerrar con evidencia",
    subtitle: "De la necesidad acordada al resultado comprobado.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}><strong>Una entrega termina cuando la evidencia demuestra que cumple el acuerdo de cierre.</strong></blockquote>
        <p className={styles.sub}>Con esta clase cerramos el bloque sobre necesidades, alcance y planificación. Continúa en el día 214 para leer un flujo siguiendo el recorrido de un dato.</p>
      </>
    ),
  },
];

export default function Daily213Client() {
  const [activeSection, setActiveSection] = useState("symptom");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0.01 });

    sections.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || target?.isContentEditable || target?.closest("input, textarea, select, button, a, summary")) return;
      if (event.key.toLowerCase() === "p") window.location.href = previousLesson;
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={styles.page} lang="es">
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.brand}>
            <div className={styles.logo} aria-hidden="true" />
            <div>
              <h1>Daily Backend</h1>
              <div className={styles.brandSub}>Entrega · condiciones de cierre</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 212</Link>
            <Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link>
          </div>
        </div>
      </header>
      <main className={styles.container}>
        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.bd}>
              <div className={styles.dailyHero}>
                <time className={styles.createdAt} dateTime="2026-11-24">24/11/2026</time>
                <div className={styles.badge}>Daily #213 • Production Backend</div>
                <h2 className={styles.title}>Acordar qué significa «terminado»</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>5 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Entrega</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Define qué evidencia necesita el equipo para cerrar una entrega.</p>
              </div>
              <nav className={styles.toc} aria-label="Índice">
                {sections.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={activeSection === id ? `${styles.tocLink} ${styles.active}` : styles.tocLink}
                    aria-current={activeSection === id ? "location" : undefined}
                  >
                    {label}
                  </a>
                ))}
              </nav>
              {sections.map(({ id, title, subtitle, chip, content }) => (
                <section className={styles.section} id={id} key={id}>
                  <div className={styles.shd}>
                    <div>
                      <h3>{title}</h3>
                      <p className={styles.sub}>{subtitle}</p>
                    </div>
                    <span className={styles.chip}>{chip}</span>
                  </div>
                  <div className={styles.sbd}>{content}</div>
                </section>
              ))}
              <div className={styles.relatedLinks}>
                <Link className={styles.pill} href="/daily/214">Día 214: leer código siguiendo un dato</Link>
                <Link className={styles.pill} href={previousLesson}>Día 212: estimar haciendo visibles los supuestos</Link>
                <Link className={styles.pill} href="/daily/201">Día 201: demostrar una corrección</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 212</Link>
                <Link className={styles.btn} href="/daily">Ver archivo</Link>
                <Link className={styles.btn} href="/calendar">Ver calendario</Link>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
