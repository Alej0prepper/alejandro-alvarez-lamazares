"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/220";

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
    title: "¿Cuál fue el tercer escaneo?",
    subtitle: "El lector registró cuatro códigos en este orden: 20, 10, 20, 99.",
    chip: "Problema",
    content: (
      <>
        <p className={styles.sub}>
          En el día 220 usamos un <code>HashSet&lt;int&gt;</code> para consultar si un código
          de entrada era válido. Hoy queremos recuperar el tercer escaneo, que fue el
          segundo <code>20</code>. Si guardas solo los códigos distintos, el conjunto reúne
          ambas apariciones en un solo elemento y pierdes la posición de cada intento.
        </p>
        <p className={styles.sub}>
          <strong>La colección determina el coste de la operación y qué información podrás recuperar después.</strong>
        </p>
      </>
    ),
  },
  {
    id: "collections",
    label: "2) Tres preguntas",
    title: "Elige según lo que vas a consultar",
    subtitle: "La misma puerta necesita recuperar posiciones, comprobar pertenencia y buscar titulares.",
    chip: "Colecciones",
    content: (
      <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left [overflow-wrap:anywhere]`}>
        <thead>
          <tr>
            <th scope="col">Pregunta</th>
            <th scope="col">Colección en .NET</th>
            <th scope="col">Qué aporta</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">¿Cuál fue el tercer escaneo?</th>
            <td><code>List&lt;int&gt;</code></td>
            <td>Conserva el orden y las repeticiones. Accedes al tercer elemento con el índice <code>2</code>.</td>
          </tr>
          <tr>
            <th scope="row">¿Ya entró alguien con este código?</th>
            <td><code>HashSet&lt;int&gt;</code></td>
            <td>Guarda cada código admitido una sola vez y permite comprobar si ya estaba registrado.</td>
          </tr>
          <tr>
            <th scope="row">¿A nombre de quién está la entrada?</th>
            <td><code>Dictionary&lt;int, string&gt;</code></td>
            <td>Asocia cada código con el nombre de su titular.</td>
          </tr>
        </tbody>
      </table>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "Registra todos los intentos y decide el acceso",
    subtitle: "El código 10 pertenece a Ana, el 20 a Luis y cada entrada permite un solo acceso.",
    chip: "Backend",
    content: (
      <>
        <pre><code className="language-csharp">{`var holderByCode = new Dictionary<int, string>
{
    [10] = "Ana",
    [20] = "Luis"
};

var admittedCodes = new HashSet<int>();
var scanHistory = new List<int>();

foreach (int code in new[] { 20, 10, 20, 99 })
{
    scanHistory.Add(code);

    if (!holderByCode.TryGetValue(code, out var holder))
    {
        Console.WriteLine($"Código desconocido: {code}");
        continue;
    }

    if (!admittedCodes.Add(code))
    {
        Console.WriteLine($"Entrada ya utilizada: {code}");
        continue;
    }

    Console.WriteLine($"Acceso permitido a {holder}");
}`}</code></pre>
        <p className={styles.sub}>
          <code>scanHistory.Add(code)</code> se ejecuta antes de validar. Así, tanto el segundo
          {" "}<code>20</code> como el <code>99</code> quedan en el historial aunque se rechacen.
        </p>
        <p className={styles.sub}>
          <code>TryGetValue</code> comprueba en una sola consulta si existe el código y,
          cuando existe, recupera el titular. Luego, <code>admittedCodes.Add(code)</code>
          {" "}devuelve <code>true</code> al incorporar el código y <code>false</code> si ya
          estaba registrado. Ese resultado decide si la entrada puede usarse.
        </p>
        <p className={styles.sub}>
          El ejemplo procesa los escaneos en orden en un único proceso. El conjunto
          conserva los códigos admitidos durante esa ejecución.
        </p>
      </>
    ),
  },
  {
    id: "qa",
    label: "4) Mirada de QA",
    title: "Comprueba el historial y cada decisión",
    subtitle: "Los rechazos también forman parte del historial.",
    chip: "QA",
    content: (
      <>
        <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left [overflow-wrap:anywhere]`}>
          <thead>
            <tr>
              <th scope="col">Comprobación</th>
              <th scope="col">Resultado esperado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Historial completo</th>
              <td><code>[20, 10, 20, 99]</code>, en ese orden.</td>
            </tr>
            <tr>
              <th scope="row">Accesos permitidos</th>
              <td>Dos, primero Luis y después Ana.</td>
            </tr>
            <tr>
              <th scope="row">Segundo intento con <code>20</code></th>
              <td>Se informa que la entrada ya fue utilizada.</td>
            </tr>
            <tr>
              <th scope="row">Intento con <code>99</code></th>
              <td>Se informa que el código es desconocido y queda en el historial.</td>
            </tr>
          </tbody>
        </table>
        <p className={styles.sub}>
          Si alguien mueve <code>scanHistory.Add(code)</code> al final del bucle, los dos
          {" "}<code>continue</code> saltan el registro de los intentos rechazados. Una prueba
          que solo cuente accesos permitidos seguiría pasando. Compara la secuencia
          completa para detectar que quedaría reducida a <code>[20, 10]</code>.
        </p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "5) Mini reto",
    title: "Cuenta los intentos por código",
    subtitle: "Incluye los códigos desconocidos.",
    chip: "Práctica",
    content: (
      <>
        <p className={styles.sub}>
          Para <code>[20, 10, 20, 99]</code>, debes poder consultar el <code>20</code> y
          obtener <code>2</code>. ¿Qué usarías como clave y como valor? Si guardaras
          únicamente esos conteos, ¿podrías reconstruir el tercer escaneo?
        </p>
        <details className={styles.proDetails}>
          <summary>Ver la respuesta</summary>
          <div className={styles.proBody}>
            <p className={styles.sub}>
              Usa un <code>Dictionary&lt;int, int&gt;</code> con el código como clave y el
              número de intentos como valor. Los resultados son 2 para el <code>20</code> y
              1 para cada uno de los otros códigos. Distintos órdenes pueden producir los
              mismos conteos. Conserva el historial si necesitas consultar el tercer escaneo.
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
    subtitle: "Parte de la pregunta que el código necesita responder.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}>
          Si importa <strong>en qué orden ocurrió</strong>, piensa en una lista.
          Si importa <strong>si ya ocurrió</strong>, piensa en un conjunto.
          Si necesitas <strong>un dato asociado a una clave</strong>, piensa en un diccionario.
        </blockquote>
        <p className={styles.sub}>
          En el día 222, «Composición frente a herencia», veremos cómo compartir un
          comportamiento entre clases y qué ocurre cuando una de ellas necesita cambiarlo.
        </p>
      </>
    ),
  },
];

export default function Daily221Client() {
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
              <div className={styles.brandSub}>Código · colecciones</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 220</Link>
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
                <div className={styles.badge}>Daily #221 • Production Backend</div>
                <h2 className={styles.title}>Elegir una colección según la operación</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>4 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Colecciones</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Elige entre <code>List&lt;T&gt;</code>, <code>HashSet&lt;T&gt;</code> y <code>Dictionary&lt;TKey, TValue&gt;</code> según la pregunta que necesita responder el código.</p>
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
                <Link className={styles.pill} href={previousLesson}>Día 220: complejidad algorítmica con un problema cotidiano</Link>
                <Link className={styles.pill} href="/daily/222">Día 222: composición frente a herencia</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 220</Link>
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
