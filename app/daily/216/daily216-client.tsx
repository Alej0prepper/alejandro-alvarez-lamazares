"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/215";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  content: ReactNode;
};

const discountCases = [
  [100, 15, "85"],
  [100, 0, "100"],
  [100, 100, "0"],
  [0, 15, "0"],
  [-1, 15, "originalPrice"],
  [100, -1, "discountPercent"],
  [100, 101, "discountPercent"],
  [-1, 101, "originalPrice"],
] as const;

const sections: LessonSection[] = [
  {
    id: "symptom",
    label: "1) El problema",
    title: "Las validaciones esconden el cálculo",
    subtitle: "El precio debe ser mayor o igual a cero y el descuento debe estar entre 0 y 100, ambos incluidos.",
    chip: "Problema",
    content: (
      <>
        <p className={styles.sub}>Retomamos el cálculo de descuentos del día 215 y añadimos dos validaciones. Una implementación posible anida la comprobación del porcentaje dentro de la del precio.</p>
        <pre><code>{`public static decimal CalculateDiscountedPrice(
    decimal originalPrice,
    decimal discountPercent)
{
    if (originalPrice >= 0)
    {
        if (discountPercent >= 0 && discountPercent <= 100)
        {
            return originalPrice * (1 - discountPercent / 100m);
        }
        else
        {
            throw new ArgumentOutOfRangeException(
                nameof(discountPercent));
        }
    }
    else
    {
        throw new ArgumentOutOfRangeException(
            nameof(originalPrice));
    }
}`}</code></pre>
        <p className={styles.sub}>Para saber cuándo se ejecuta el cálculo, hay que mantener presentes las condiciones de cada nivel.</p>
      </>
    ),
  },
  {
    id: "idea",
    label: "2) La idea clave",
    title: "Identifica qué debe detener la operación",
    subtitle: "Una guarda comprueba una condición que impide continuar y termina ese recorrido de inmediato.",
    chip: "Guardas",
    content: (
      <>
        <p className={styles.sub}>Según el contrato de la función, una guarda puede devolver un resultado de rechazo, devolver un valor previsto o lanzar una excepción.</p>
        <p className={styles.sub}>Una vez superadas las guardas, el camino principal queda visible con menos anidamiento.</p>
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "Valida primero y calcula después",
    subtitle: "Cada argumento inválido tiene su propia salida.",
    chip: ".NET",
    content: (
      <>
        <pre><code>{`public static decimal CalculateDiscountedPrice(
    decimal originalPrice,
    decimal discountPercent)
{
    if (originalPrice < 0)
        throw new ArgumentOutOfRangeException(
            nameof(originalPrice));

    if (discountPercent < 0 || discountPercent > 100)
        throw new ArgumentOutOfRangeException(
            nameof(discountPercent));

    return originalPrice * (1 - discountPercent / 100m);
}`}</code></pre>
        <ol className={`${styles.bullets} list-decimal`}>
          <li>Si el precio es inválido, lanza una excepción para <code>originalPrice</code>.</li>
          <li>Si el descuento es inválido, lanza una excepción para <code>discountPercent</code>.</li>
          <li>Con ambos argumentos válidos, calcula el precio.</li>
        </ol>
      </>
    ),
  },
  {
    id: "backend",
    label: "4) Criterio backend",
    title: "Conserva el contrato y el orden de validación",
    subtitle: "El primer rechazo forma parte del comportamiento observable.",
    chip: "Backend",
    content: (
      <>
        <p className={styles.sub}>La condición válida <code>discountPercent &gt;= 0 &amp;&amp; discountPercent &lt;= 100</code> exige cumplir ambos límites. Su negación, <code>discountPercent &lt; 0 || discountPercent &gt; 100</code>, rechaza el valor si queda fuera de cualquiera de los dos.</p>
        <p className={styles.sub}>El método usa excepciones porque su contrato trata esos valores como argumentos inválidos. Si una operación de negocio devuelve un resultado explícito de rechazo, su guarda debe respetar esa forma de salida.</p>
        <p className={styles.sub}>Si ambos argumentos son inválidos, las dos versiones señalan primero <code>originalPrice</code>. Invertir las guardas cambiaría el error que recibe quien llama al método.</p>
        <p className={styles.sub}>Un <code>if/else</code> sigue siendo adecuado cuando expresa dos caminos válidos que requieren trabajo propio.</p>
      </>
    ),
  },
  {
    id: "qa",
    label: "5) Mirada de QA",
    title: "Ejecuta los mismos casos antes y después",
    subtitle: "Comprueba valores límite, rechazos y el primer error cuando hay dos entradas inválidas.",
    chip: "QA",
    content: (
      <>
        <div className="overflow-x-auto">
          <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left`}>
            <caption>Comportamiento esperado del cálculo de descuentos</caption>
            <thead>
              <tr><th scope="col">Precio</th><th scope="col">Descuento (%)</th><th scope="col">Precio final o parámetro inválido</th></tr>
            </thead>
            <tbody>
              {discountCases.map(([price, discount, expected]) => (
                <tr key={`${price}:${discount}`}>
                  <td>{price}</td>
                  <td>{discount}</td>
                  <td><code>{expected}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.sub}>Para los rechazos, comprueba el tipo <code>ArgumentOutOfRangeException</code> y el valor de <code>ParamName</code>. Así el caso con dos argumentos inválidos detecta un cambio en el orden.</p>
        <p className={styles.sub}>Si una operación guarda un registro, coloca las validaciones necesarias antes de guardar. En un caso de rechazo, comprueba también que el estado persistido sea igual al que había antes de la operación.</p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "6) Mini reto",
    title: "Aplica guardas a una comprobación de existencias",
    subtitle: "Conserva el orden de las validaciones y los tres mensajes.",
    chip: "Kotlin",
    content: (
      <>
        <pre><code>{`if (quantity > 0) {
    if (quantity <= availableStock) {
        return "Accepted"
    } else {
        return "InsufficientStock"
    }
} else {
    return "InvalidQuantity"
}`}</code></pre>
        <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <pre><code>{`if (quantity <= 0) return "InvalidQuantity"
if (quantity > availableStock) return "InsufficientStock"
return "Accepted"`}</code></pre>
            <p className={styles.sub}>Con 3 unidades disponibles, pedir 0 devuelve <code>InvalidQuantity</code>, pedir 4 devuelve <code>InsufficientStock</code> y pedir 3 devuelve <code>Accepted</code>.</p>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "7) Cierre",
    title: "Regla mental",
    subtitle: "Las salidas tempranas hacen visible el recorrido de una entrada válida.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}><strong>Resuelve primero las condiciones que detienen el recorrido y deja visible el trabajo principal.</strong></blockquote>
        <p className={styles.sub}>En el día 217 veremos cómo extraer una función pura para separar un cálculo de sus efectos externos.</p>
      </>
    ),
  },
];

export default function Daily216Client() {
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
              <div className={styles.brandSub}>Código · cláusulas de guarda</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 215</Link>
            <Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link>
          </div>
        </div>
      </header>
      <main className={styles.container}>
        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.bd}>
              <div className={styles.dailyHero}>
                <time className={styles.createdAt} dateTime="2026-12-01">01/12/2026</time>
                <div className={styles.badge}>Daily #216 • Production Backend</div>
                <h2 className={styles.title}>Simplificar condiciones con cláusulas de guarda</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>5 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Validación</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Reduce el anidamiento separando las condiciones que impiden continuar del camino principal de una función.</p>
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
                <Link className={styles.pill} href={previousLesson}>Día 215: nombres que evitan errores</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 215</Link>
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
