"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/216";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  content: ReactNode;
};

const shippingCases = [
  [99, 100, 5, 5],
  [100, 100, 5, 0],
  [101, 100, 5, 0],
  [99, 150, 8, 8],
] as const;

const sections: LessonSection[] = [
  {
    id: "symptom",
    label: "1) El problema",
    title: "Una consulta precede al cálculo",
    subtitle: "El envío cuesta 5 y es gratuito a partir de un subtotal de 100.",
    chip: "Problema",
    content: (
      <>
        <pre><code>{`public async Task<decimal> GetShippingCostAsync(Guid cartId)
{
    var subtotal = await _repository.GetSubtotalAsync(cartId);

    if (subtotal < 0)
        throw new ArgumentOutOfRangeException(nameof(subtotal));

    return subtotal >= 100m ? 0m : 5m;
}`}</code></pre>
        <p className={styles.sub}>El método recibe el identificador del carrito. Para comprobar qué ocurre con un subtotal de 100, primero hay que preparar el repositorio o configurar un doble que devuelva ese importe.</p>
      </>
    ),
  },
  {
    id: "idea",
    label: "2) La idea clave",
    title: "Haz explícitas las entradas de la regla",
    subtitle: "El cálculo necesita el subtotal, el umbral y la tarifa.",
    chip: "Pureza",
    content: (
      <>
        <p className={styles.sub}>Una función pura devuelve el mismo resultado para las mismas entradas válidas y evita efectos externos como modificar objetos recibidos, escribir archivos o guardar registros.</p>
        <p className={styles.sub}>Leer la hora actual, una base de datos o una configuración mutable puede producir resultados distintos con los mismos argumentos. Al entregar esos valores como parámetros, puedes entender la regla leyendo su firma y su implementación.</p>
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "Extrae el cálculo y conserva la consulta",
    subtitle: "El repositorio obtiene el subtotal y el método coordinador se lo pasa a la función.",
    chip: ".NET",
    content: (
      <>
        <pre><code>{`public static decimal CalculateShippingCost(
    decimal subtotal,
    decimal freeShippingThreshold,
    decimal standardShippingCost)
{
    if (subtotal < 0)
        throw new ArgumentOutOfRangeException(nameof(subtotal));

    return subtotal >= freeShippingThreshold
        ? 0m
        : standardShippingCost;
}`}</code></pre>
        <p className={styles.sub}>El ejemplo supone que el umbral y la tarifa ya son válidos. La guarda conserva el rechazo del subtotal negativo.</p>
        <pre><code>{`public async Task<decimal> GetShippingCostAsync(Guid cartId)
{
    var subtotal = await _repository.GetSubtotalAsync(cartId);

    return CalculateShippingCost(
        subtotal: subtotal,
        freeShippingThreshold: 100m,
        standardShippingCost: 5m);
}`}</code></pre>
      </>
    ),
  },
  {
    id: "backend",
    label: "4) Criterio backend",
    title: "Conserva el contrato al extraer la función",
    subtitle: "Con un subtotal de 100, el envío sigue costando 0.",
    chip: "Backend",
    content: (
      <>
        <p className={styles.sub}>El coordinador sigue consultando el subtotal actualizado. Si el umbral y la tarifa vienen de configuración, puede leerlos allí y pasarlos a la función.</p>
        <p className={styles.sub}>La comparación <code>&gt;=</code> incluye el umbral. Con <code>&gt;</code>, un subtotal exactamente igual a 100 pagaría la tarifa normal.</p>
        <p className={styles.sub}><code>static</code> indica que el método prescinde de una instancia. Para evaluar su pureza, revisa también qué datos lee y qué efectos produce. Un método estático puede acceder a una variable global o escribir un archivo.</p>
      </>
    ),
  },
  {
    id: "qa",
    label: "5) Mirada de QA",
    title: "Comprueba el límite y los argumentos",
    subtitle: "Cada prueba responde una pregunta sobre el cálculo o sobre su uso.",
    chip: "QA",
    content: (
      <>
        <div className="overflow-x-auto">
          <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left`}>
            <caption>Coste de envío esperado</caption>
            <thead>
              <tr><th scope="col">Subtotal</th><th scope="col">Umbral gratuito</th><th scope="col">Tarifa normal</th><th scope="col">Resultado</th></tr>
            </thead>
            <tbody>
              {shippingCases.map(([subtotal, threshold, rate, expected]) => (
                <tr key={`${subtotal}:${threshold}:${rate}`}>
                  <td>{subtotal}</td>
                  <td>{threshold}</td>
                  <td>{rate}</td>
                  <td>{expected}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.sub}>En una prueba de xUnit, llama al cálculo con argumentos fijos.</p>
        <pre><code>{`Assert.Equal(
    5m,
    CalculateShippingCost(99m, 100m, 5m));`}</code></pre>
        <ul className={`${styles.bullets} list-disc`}>
          <li><strong>Cálculo.</strong> Comprueba los valores de la tabla y que un subtotal negativo lance <code>ArgumentOutOfRangeException</code> para <code>subtotal</code>.</li>
          <li><strong>Integración.</strong> Comprueba que el repositorio devuelve el subtotal del carrito solicitado.</li>
          <li><strong>Coordinación.</strong> Comprueba que la operación aplica el umbral y la tarifa correspondientes al subtotal recibido.</li>
          <li><strong>Recorrido completo.</strong> Comprueba el coste que recibe el usuario, por ejemplo 0 para un carrito cuyo subtotal alcanza el umbral.</li>
        </ul>
      </>
    ),
  },
  {
    id: "challenge",
    label: "6) Mini reto",
    title: "Comprueba cuándo vence una reserva",
    subtitle: "La reserva se considera vencida al alcanzar su fecha de vencimiento.",
    chip: "Práctica",
    content: (
      <>
        <p className={styles.sub}>Un método consulta la hora actual y decide si una reserva ha vencido. ¿Qué parámetros necesita la regla para comprobarla con una hora fija?</p>
        <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <pre><code>{`public static bool IsExpired(
    DateTimeOffset expiresAt,
    DateTimeOffset now)
{
    return now >= expiresAt;
}`}</code></pre>
            <p className={styles.sub}>El coordinador obtiene la hora actual y la pasa como <code>now</code>. En la prueba, si la reserva vence a las 12:00 UTC, pasa las 11:59 UTC del mismo día para esperar <code>false</code> y las 12:00 UTC para esperar <code>true</code>.</p>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "7) Cierre",
    title: "Regla mental",
    subtitle: "La firma de la función muestra los datos que explican el resultado.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}><strong>Obtén los datos fuera y calcula con entradas explícitas dentro.</strong></blockquote>
        <p className={styles.sub}>En el día 218 veremos cómo la mutabilidad y las referencias compartidas pueden producir cambios inesperados.</p>
      </>
    ),
  },
];

export default function Daily217Client() {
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
              <div className={styles.brandSub}>Código · funciones puras</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 216</Link>
            <Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link>
          </div>
        </div>
      </header>
      <main className={styles.container}>
        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.bd}>
              <div className={styles.dailyHero}>
                <time className={styles.createdAt} dateTime="2026-12-03">03/12/2026</time>
                <div className={styles.badge}>Daily #217 • Production Backend</div>
                <h2 className={styles.title}>Extraer una función pura</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>5 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Pureza</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Separa un cálculo de sus dependencias externas para hacerlo más fácil de comprender y comprobar.</p>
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
                <Link className={styles.pill} href={previousLesson}>Día 216: simplificar condiciones con cláusulas de guarda</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 216</Link>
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
