"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/221";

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
    title: "El contenido sigue igual; cambia el destino",
    subtitle: "Dos informes sobre un evento empiezan guardándose en disco.",
    chip: "Problema",
    content: (
      <>
        <p className={styles.sub}>
          Un equipo genera dos informes: uno resume los accesos por hora y otro enumera
          las entradas rechazadas. Para reutilizar el método <code>Save()</code>, alguien
          crea una clase base llamada <code>FileReport</code>. Los dos informes heredan de ella.
        </p>
        <p className={styles.sub}>
          Llega un requisito nuevo: el informe de rechazos también debe escribirse en
          memoria para mostrar una vista previa. <strong>El contenido sigue siendo el
          mismo. Lo que cambia es el destino.</strong> Si creamos
          {" "}<code>RejectedEntriesFileReport</code> y <code>RejectedEntriesPreviewReport</code>,
          terminamos con dos clases para representar el mismo informe. ¿Qué ocurre
          cuando también nos piden una vista previa del resumen por hora?
        </p>
      </>
    ),
  },
  {
    id: "decision",
    label: "2) La idea clave",
    title: "Separa qué escribir de dónde escribirlo",
    subtitle: "La jerarquía ha unido dos decisiones que necesitan variar por separado.",
    chip: "Criterio backend",
    content: (
      <>
        <p className={styles.sub}>
          Con <strong>herencia</strong>, una clase derivada se compromete a cumplir el
          contrato de la clase base. Tiene sentido que un <code>HourlyReport</code> sea
          un tipo de <code>Report</code> si cualquier consumidor puede pedirle a un
          {" "}<code>Report</code> que genere su contenido y ambas clases cumplen esa promesa.
        </p>
        <p className={styles.sub}>
          Con <strong>composición</strong>, un objeto se apoya en otro para realizar parte
          del trabajo. El informe sabe <strong>qué escribir</strong> y el destino sabe
          {" "}<strong>dónde escribirlo</strong>. Puedes elegir ambas cosas de forma independiente.
        </p>
        <p className={styles.sub}>
          La hipótesis es que podemos cambiar el destino sin duplicar la lógica del
          informe. Lo comprobaremos generando el mismo contenido en memoria y en un archivo.
          Heredar solo para obtener <code>Save()</code> nos ataba al disco; delegar la
          escritura permite sustituir esa parte sin crear otra clase de informe.
        </p>
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "Pasa el destino al construir el informe",
    subtitle: ".NET ya ofrece TextWriter, una abstracción para escribir texto.",
    chip: ".NET",
    content: (
      <>
        <p className={styles.sub}>
          Este ejemplo usa un constructor primario de C# 12. En un proyecto .NET con
          importaciones implícitas desactivadas, añade <code>using System.IO;</code> y
          {" "}<code>using System.Collections.Generic;</code>.
        </p>
        <pre><code className="language-csharp">{`public sealed class RejectedEntriesReport(TextWriter destination)
{
    public void Write(IEnumerable<int> rejectedCodes)
    {
        destination.WriteLine("Entradas rechazadas");

        foreach (int code in rejectedCodes)
            destination.WriteLine(code);
    }
}`}</code></pre>
        <p className={styles.sub}>
          Para generar una vista previa, usamos un <code>StringWriter</code>, que
          conserva el texto en memoria.
        </p>
        <pre><code className="language-csharp">{`using var preview = new StringWriter();
var report = new RejectedEntriesReport(preview);

report.Write(new[] { 42, 17 });
string text = preview.ToString();`}</code></pre>
        <p className={styles.sub}>
          Para guardar el mismo contenido en disco, cambiamos el destino al construir
          el informe. Ejecuta este bloque como alternativa al anterior:
        </p>
        <pre><code className="language-csharp">{`using var file = File.CreateText("rechazos.txt");
var report = new RejectedEntriesReport(file);

report.Write(new[] { 42, 17 });`}</code></pre>
        <p className={styles.sub}>
          Aquí aparecen <strong>las dos técnicas a la vez</strong>.
          {" "}<code>StringWriter</code> y <code>StreamWriter</code> heredan de
          {" "}<code>TextWriter</code>. Por eso el informe puede usar cualquiera de los dos.
          A su vez, <code>RejectedEntriesReport</code> usa composición al guardar una
          referencia al destino y delegarle cada escritura. La herencia describe qué
          destinos son intercambiables. La composición permite elegir uno para cada informe.
        </p>
        <p className={styles.sub}>
          Quien crea el destino lo libera con <code>using</code>; el informe no lo cierra.
          Al salir del ámbito, el escritor de archivo vuelca el búfer y cierra el archivo.
          <code>File.CreateText</code> crea el archivo o sobrescribe uno existente con ese nombre.
        </p>
      </>
    ),
  },
  {
    id: "qa",
    label: "4) Mirada de QA",
    title: "Comprueba la salida real y su orden",
    subtitle: "El destino en memoria permite probar el contenido sin un archivo temporal.",
    chip: "QA",
    content: (
      <>
        <p className={styles.sub}>
          Esta prueba de xUnit (con <code>using Xunit;</code>) detectaría, por ejemplo,
          que alguien ordenó los códigos por valor cuando el informe debía conservar
          el orden de llegada.
        </p>
        <pre><code className="language-csharp">{`[Fact]
public void Write_PreservesTheOrderOfRejectedCodes()
{
    using var destination = new StringWriter();
    var report = new RejectedEntriesReport(destination);

    report.Write(new[] { 42, 17 });

    using var reader = new StringReader(destination.ToString());
    Assert.Equal("Entradas rechazadas", reader.ReadLine());
    Assert.Equal("42", reader.ReadLine());
    Assert.Equal("17", reader.ReadLine());
    Assert.Null(reader.ReadLine());
}`}</code></pre>
        <p className={styles.sub}>
          Usar <code>42</code> antes que <code>17</code> es deliberado. Si la prueba
          usara <code>17, 42</code>, una ordenación accidental produciría la misma salida
          y el defecto pasaría inadvertido. La última aserción también detecta líneas extra.
        </p>
        <p className={styles.sub}>
          Esta prueba verifica el contenido generado. Para comprobar la integración
          con disco, escribe en un archivo temporal, cierra el escritor y vuelve a leer
          sus líneas: deben ser «Entradas rechazadas», «42» y «17», en ese orden.
        </p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "5) Mini reto",
    title: "Un nuevo formato: CSV",
    subtitle: "El informe de rechazos también debe poder generarse en CSV.",
    chip: "Práctica",
    content: (
      <>
        <p className={styles.sub}>
          Dibuja las cuatro combinaciones posibles entre <strong>formato</strong>
          {" "}(texto o CSV) y <strong>destino</strong> (memoria o archivo).
          ¿Qué responsabilidad ya puedes reutilizar en las cuatro? ¿Qué parte del
          código tendrías que separar para poder elegir el formato?
        </p>
        <details className={styles.proDetails}>
          <summary>Ver una pista</summary>
          <div className={styles.proBody}>
            <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left [overflow-wrap:anywhere]`}>
              <caption>Dos formatos × dos destinos</caption>
              <thead><tr><th scope="col">Formato</th><th scope="col">Memoria</th><th scope="col">Archivo</th></tr></thead>
              <tbody>
                <tr><th scope="row">Texto</th><td>Texto + StringWriter</td><td>Texto + StreamWriter</td></tr>
                <tr><th scope="row">CSV</th><td>CSV + StringWriter</td><td>CSV + StreamWriter</td></tr>
              </tbody>
            </table>
            <p className={styles.sub}>
              Los destinos ya escriben texto sin conocer el formato. La cabecera y la
              representación de cada entrada siguen dentro de <code>Write</code>;
              esa es la responsabilidad que necesitas separar para elegir el formato.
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
    subtitle: "Elige según el contrato y la parte que necesita cambiar.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}>
          Para decidir si heredar, pregunta «¿puedo usar esta clase donde se espera
          la clase base?». Para detectar una oportunidad de composición, pregunta
          «¿qué parte necesito poder cambiar por separado?».
        </blockquote>
        <p className={styles.sub}>
          El mismo informe puede escribir en memoria o en disco porque delega el
          destino. En el día 223, «Crear una abstracción cuando existe una frontera»,
          veremos cómo reconocer cuándo esa separación merece un contrato propio.
        </p>
      </>
    ),
  },
];

export default function Daily222Client() {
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
              <div className={styles.brandSub}>Código · composición y herencia</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 221</Link>
            <Link className={`${styles.btn} ${styles.primary}`} href="#symptom">Empezar <span className={styles.kbd}>↓</span></Link>
          </div>
        </div>
      </header>
      <main className={styles.container}>
        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.bd}>
              <div className={styles.dailyHero}>
                <time className={styles.createdAt} dateTime="2026-12-10">10/12/2026</time>
                <div className={styles.badge}>Daily #222 • Production Backend</div>
                <h2 className={styles.title}>Composición frente a herencia</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>4 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Diseño de clases</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Decide cuándo una clase debe heredar de otra y cuándo conviene delegar una tarea a un objeto que pueda sustituirse.</p>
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
                <Link className={styles.pill} href={previousLesson}>Día 221: elegir una colección según la operación</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 221</Link>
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
