"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/214";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  content: ReactNode;
};

const namingExamples = [
  ["timeout", "timeoutMilliseconds", "Segundos frente a milisegundos."],
  ["date", "reservationStartsAt", "Qué momento representa."],
  ["quantity", "requestedQuantity", "Cantidad solicitada frente a disponible."],
  ["price", "unitPrice", "Precio unitario frente a importe de la línea."],
  ["flag", "isCancelled", "Qué condición expresa el booleano."],
] as const;

const sections: LessonSection[] = [
  {
    id: "symptom",
    label: "1) El problema",
    title: "Un descuento del 15 % produce un precio negativo",
    subtitle: "El nombre del parámetro deja la escala abierta a interpretación.",
    chip: "Síntoma",
    content: (
      <>
        <pre><code>var result = ApplyDiscount(100m, 15m);</code></pre>
        <p className={styles.sub}>La llamada parece aplicar un descuento del 15 % a un precio de 100. Al abrir la función encuentras este cálculo:</p>
        <pre><code>{`public static decimal ApplyDiscount(
    decimal price,
    decimal discount)
{
    return price * (1 - discount);
}`}</code></pre>
        <p className={styles.sub}>El resultado es <code>-1400</code>. La función esperaba <code>0.15</code> y recibió <code>15</code>. Ambos valores caben en un <code>decimal</code> y el nombre <code>discount</code> deja implícita la escala.</p>
      </>
    ),
  },
  {
    id: "idea",
    label: "2) La idea clave",
    title: "Un buen nombre reduce las interpretaciones posibles",
    subtitle: "Expresa el significado, la unidad o escala y el papel del dato.",
    chip: "Criterio",
    content: (
      <>
        <p className={styles.sub}>En el <Link className="underline" href={previousLesson}>día 214</Link> seguimos un dato entre capas. Para que ese recorrido sea más fácil de interpretar, pregunta qué puede deducir otra persona al leer cada nombre:</p>
        <ul className={`${styles.bullets} list-disc`}>
          <li>Qué representa el dato.</li>
          <li>En qué unidad o escala se expresa.</li>
          <li>Qué papel cumple en ese contexto.</li>
        </ul>
        <p className={styles.sub}>Añade el detalle que evite una confusión razonable. En una función pequeña puede bastar <code>quantity</code>. Al manejar existencias y solicitudes, <code>availableQuantity</code> y <code>requestedQuantity</code> aclaran qué valor usar.</p>
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "Elige una escala y hazla visible en la llamada",
    subtitle: "El porcentaje de 0 a 100 y la proporción de 0 a 1 son dos contratos posibles.",
    chip: "Contrato",
    content: (
      <>
        <p className={styles.sub}>Si el equipo acuerda usar porcentajes, el nombre <code>discountPercent</code> indica que <code>15m</code> representa el 15 %. El cálculo divide ese valor entre 100.</p>
        <pre><code>{`public static decimal CalculateDiscountedPrice(
    decimal originalPrice,
    decimal discountPercent)
{
    return originalPrice * (1 - discountPercent / 100m);
}`}</code></pre>
        <pre><code>{`var discountedPrice = CalculateDiscountedPrice(
    originalPrice: 100m,
    discountPercent: 15m); // 85`}</code></pre>
        <p className={styles.sub}>Si el equipo acuerda usar una proporción, esta sería la implementación alternativa. <code>discountRate</code> recibe <code>0.15m</code> para el mismo descuento.</p>
        <pre><code>{`public static decimal CalculateDiscountedPrice(
    decimal originalPrice,
    decimal discountRate)
{
    return originalPrice * (1 - discountRate);
}`}</code></pre>
        <pre><code>{`var discountedPrice = CalculateDiscountedPrice(
    originalPrice: 100m,
    discountRate: 0.15m); // 85`}</code></pre>
        <p className={styles.sub}>Mantén la representación acordada en el contrato, el código y las pruebas. Los ejemplos muestran el cálculo con entradas válidas. El nombre comunica la escala y una validación debe proteger el rango permitido.</p>
      </>
    ),
  },
  {
    id: "backend",
    label: "4) Criterio backend",
    title: "Describe lo que el código sabe y hace",
    subtitle: "El nombre de un dato o una función debe coincidir con su comportamiento.",
    chip: "Backend",
    content: (
      <>
        <div className="overflow-x-auto">
          <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left`}>
            <caption>Nombres que aclaran el significado, la unidad o el papel</caption>
            <thead>
              <tr><th scope="col">Nombre ambiguo</th><th scope="col">Nombre más preciso</th><th scope="col">Confusión que evita</th></tr>
            </thead>
            <tbody>
              {namingExamples.map(([ambiguous, precise, ambiguity]) => (
                <tr key={ambiguous}>
                  <th scope="row"><code>{ambiguous}</code></th>
                  <td><code>{precise}</code></td>
                  <td>{ambiguity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.sub}><code>isPaid</code> describe un pago confirmado. <code>canPrepare</code> comunica una decisión que quizá también dependa de existencias o de una autorización. Usa el nombre que corresponda al hecho o a la decisión que el código determina.</p>
        <p className={styles.sub}><code>ValidateOrder</code> sugiere que la función comprueba condiciones. Si también guarda el pedido y envía mensajes, el nombre deja ocultos esos efectos.</p>
      </>
    ),
  },
  {
    id: "qa",
    label: "5) Mirada de QA",
    title: "Usa valores que hagan visible el intercambio",
    subtitle: "Un cero puede ocultar un error de escala.",
    chip: "QA",
    content: (
      <>
        <p className={styles.sub}>Al revisar código, contratos o pruebas, busca parejas que puedan confundirse:</p>
        <ul className={`${styles.bullets} list-disc`}>
          <li>Identificador interno y externo.</li>
          <li>Cantidad solicitada y aceptada.</li>
          <li>Precio unitario y total.</li>
          <li>Porcentaje y proporción.</li>
          <li>Fecha de creación y de vencimiento.</li>
        </ul>
        <p className={styles.sub}>Para un precio de 100, comprueba que el contrato de porcentaje devuelve <code>85</code> al recibir <code>15</code> y <code>99.85</code> al recibir <code>0.15</code>. Con el contrato de proporción, <code>0.15</code> debe devolver <code>85</code> y <code>15</code> debe rechazarse por quedar fuera del rango.</p>
        <p className={styles.sub}>Renombrar mejora la comprensión. Para comprobar la corrección, revisa también las asignaciones, las conversiones y el resultado observable.</p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "6) Mini reto",
    title: "Aclara los parámetros de una notificación",
    subtitle: "La firma actual deja tres significados implícitos.",
    chip: "Práctica",
    content: (
      <>
        <pre><code>{`public interface INotifier
{
    void SendNotification(int id, int time, bool flag);
}`}</code></pre>
        <p className={styles.sub}>Los parámetros representan el identificador del destinatario, una espera en segundos y si la notificación debe enviarse por correo. ¿Qué nombres propondrías?</p>
        <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <pre><code>{`public interface INotifier
{
    void SendNotification(
        int recipientId,
        int delaySeconds,
        bool sendByEmail);
}`}</code></pre>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "7) Cierre",
    title: "Regla mental",
    subtitle: "Los nombres precisos ayudan a detectar errores al leer el código.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}><strong>Nombra el dato de forma que otra persona pueda utilizarlo sin adivinar su significado.</strong></blockquote>
        <p className={styles.sub}>Continúa en el día 216 para simplificar condiciones mediante cláusulas de guarda.</p>
      </>
    ),
  },
];

export default function Daily215Client() {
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
              <div className={styles.brandSub}>Código · significado de un dato</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 214</Link>
            <Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link>
          </div>
        </div>
      </header>
      <main className={styles.container}>
        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.bd}>
              <div className={styles.dailyHero}>
                <time className={styles.createdAt} dateTime="2026-11-30">30/11/2026</time>
                <div className={styles.badge}>Daily #215 • Production Backend</div>
                <h2 className={styles.title}>Nombres que evitan errores</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>5 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Contratos</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Elige nombres que hagan explícitos el significado, las unidades y la intención de un dato.</p>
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
                <Link className={styles.pill} href="/daily/216">Día 216: simplificar condiciones con cláusulas de guarda</Link>
                <Link className={styles.pill} href={previousLesson}>Día 214: leer código siguiendo un dato</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 214</Link>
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
