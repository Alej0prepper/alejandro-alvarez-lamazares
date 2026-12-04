"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/218";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  content: ReactNode;
};

const sections: LessonSection[] = [
  {
    id: "symptom",
    label: "1) El problema",
    title: "Contar códigos válidos en la entrada",
    subtitle: "Cada asistente presenta un código y los códigos válidos ya están en memoria.",
    chip: "Problema",
    content: (
      <>
        <p className={styles.sub}>
          Imagina la lista de códigos válidos en papel. Si un código aparece en la primera
          línea, basta una comparación. Si está ausente, tienes que leer la lista entera.
        </p>
        <p className={styles.sub}>
          Con 100 códigos ausentes y una lista de 1 000 códigos válidos, haces
          {" "}<strong>100 000 comparaciones</strong> para obtener cero coincidencias.
        </p>
      </>
    ),
  },
  {
    id: "list-search",
    label: "2) Búsqueda en .NET",
    title: "Cuenta el trabajo que hace Contains",
    subtitle: "Cada código presentado inicia una búsqueda en la lista.",
    chip: "O(m × n)",
    content: (
      <>
        <p className={styles.sub}>
          <code>validCodes</code> es una <code>List&lt;int&gt;</code> y
          {" "}<code>presentedCodes</code> contiene los códigos recibidos.
        </p>
        <pre><code className="language-csharp">{`int matches = 0;

foreach (int code in presentedCodes)
{
    if (validCodes.Contains(code))
        matches++;
}`}</code></pre>
        <p className={styles.sub}>
          Solo ves un <code>foreach</code>, pero <code>List.Contains</code> recorre la lista
          hasta encontrar el código o llegar al final. Si hay <var>m</var> códigos presentados
          y <var>n</var> válidos, en el peor caso se hacen <var>m</var> × <var>n</var>{" "}
          comparaciones. Ese crecimiento se escribe <strong>O(m × n)</strong>.
        </p>
        <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left`}>
          <thead>
            <tr>
              <th scope="col">Códigos presentados</th>
              <th scope="col">Códigos válidos</th>
              <th scope="col">Comparaciones si todos están ausentes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>100</td><td>1 000</td><td>100 000</td></tr>
            <tr><td>200</td><td>1 000</td><td>200 000</td></tr>
            <tr><td>200</td><td>2 000</td><td>400 000</td></tr>
          </tbody>
        </table>
        <p className={styles.sub}>
          De la primera fila a la última, ambas entradas duplican su tamaño y el trabajo se
          {" "}<strong>cuadruplica</strong>. Para traducir ese trabajo a milisegundos, mide ambas
          versiones con volúmenes y proporciones de coincidencias representativos.
        </p>
      </>
    ),
  },
  {
    id: "set-search",
    label: "3) Preparar y reutilizar",
    title: "Construye el conjunto una vez",
    subtitle: "Un HashSet usa el hash de cada código para localizar dónde buscarlo.",
    chip: "Backend",
    content: (
      <>
        <pre><code className="language-csharp">{`var validCodeSet = validCodes.ToHashSet();
int matches = 0;

foreach (int code in presentedCodes)
{
    if (validCodeSet.Contains(code))
        matches++;
}`}</code></pre>
        <p className={styles.sub}>
          Crear el conjunto cuesta <strong>O(n) en promedio</strong> y ocupa memoria adicional.
          Cada consulta cuesta <strong>O(1) en promedio</strong>. El trabajo esperado del lote
          completo es <strong>O(n + m)</strong>. Si duplicas ambas entradas, ese trabajo
          crece aproximadamente al doble.
        </p>
        <p className={styles.sub}>
          Con <code>validCodes.ToHashSet().Contains(code)</code> dentro del bucle, reconstruirías
          el conjunto para cada código. Para una sola consulta, recorrer la lista puede ser
          más sencillo. En este lote, las consultas reutilizan el conjunto. Si cambia la lista
          de códigos válidos, actualiza el conjunto antes de usarlo con el siguiente lote.
        </p>
      </>
    ),
  },
  {
    id: "qa",
    label: "4) Mirada de QA",
    title: "Cada presentación válida cuenta",
    subtitle: "Comprueba que ambas versiones devuelvan el mismo resultado esperado.",
    chip: "QA",
    content: (
      <>
        <p className={styles.sub}>
          Con códigos válidos <code>[10, 20]</code> y presentados <code>[20, 99, 20]</code>,
          comprueba que cada versión devuelve <strong>2</strong>. El <code>99</code> queda
          fuera y cada presentación del <code>20</code> cuenta.
        </p>
        <p className={styles.sub}>
          Aplicar <code>ToHashSet()</code> también a los códigos presentados eliminaría el
          segundo <code>20</code> y el resultado bajaría a <strong>1</strong>.
        </p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "5) Mini reto",
    title: "Duplica solo los códigos presentados",
    subtitle: "Tienes 5 000 códigos válidos y recibes 300 códigos ausentes.",
    chip: "Práctica",
    content: (
      <>
        <p className={styles.sub}>
          ¿Cuántas comparaciones hace la primera versión? Si mañana llegan 600 códigos
          ausentes y la lista de válidos sigue igual, ¿qué trabajo se duplica y qué
          preparación puedes reutilizar en la segunda versión?
        </p>
        <details className={styles.proDetails}>
          <summary>Ver la respuesta</summary>
          <div className={styles.proBody}>
            <p className={styles.sub}>
              La búsqueda en la lista pasa de 300 × 5 000 = <strong>1 500 000</strong>{" "}
              a 600 × 5 000 = <strong>3 000 000</strong> comparaciones. Con el conjunto,
              se duplica el número de consultas de 300 a 600. Puedes reutilizar el mismo
              conjunto si sigue disponible y los códigos válidos se mantienen.
            </p>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "6) Cierre",
    title: "Regla mental",
    subtitle: "Multiplica las búsquedas por el trabajo de cada una.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}>
          <strong>
            Cuando veas una búsqueda dentro de un bucle, cuenta cuántas veces se ejecuta
            y cuántos elementos puede revisar cada vez.
          </strong>
        </blockquote>
        <p className={styles.sub}>
          En el día 221, «Elegir una colección según la operación», veremos cuándo
          conviene una lista, un conjunto o un diccionario según la operación más frecuente.
        </p>
      </>
    ),
  },
];

export default function Daily220Client() {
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
              <div className={styles.brandSub}>Código · complejidad algorítmica</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 218</Link>
            <Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link>
          </div>
        </div>
      </header>
      <main className={styles.container}>
        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.bd}>
              <div className={styles.dailyHero}>
                <time className={styles.createdAt} dateTime="2026-12-04">04/12/2026</time>
                <div className={styles.badge}>Daily #220 • Production Backend</div>
                <h2 className={styles.title}>Complejidad algorítmica con un problema cotidiano</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>4 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Complejidad</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Reconoce una búsqueda repetida y calcula cómo crece el trabajo cuando aumenta el volumen de datos.</p>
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
                <Link className={styles.pill} href={previousLesson}>Día 218: mutabilidad y referencias compartidas</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 218</Link>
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
