"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/213";

type LessonSection = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  chip: string;
  content: ReactNode;
};

const quantityTrace = [
  ["Cuerpo de la solicitud", 3],
  ["request.Quantity", 3],
  ["Parámetro quantity", 3],
  ["item.Quantity", 1],
] as const;

const sections: LessonSection[] = [
  {
    id: "symptom",
    label: "1) El problema",
    title: "El carrito muestra una unidad de las tres solicitadas",
    subtitle: "Una pregunta concreta orienta la lectura.",
    chip: "Síntoma",
    content: (
      <>
        <p className={styles.sub}>Un usuario añade tres unidades de un producto, pero en el carrito solo aparece una. Abres el proyecto y encuentras controladores, servicios, DTO, entidades, repositorios y mapeadores.</p>
        <blockquote className={styles.quote}>¿Qué ocurre con la cantidad desde que entra hasta que vuelve al usuario?</blockquote>
      </>
    ),
  },
  {
    id: "idea",
    label: "2) La idea clave",
    title: "Sigue el valor a través de las capas",
    subtitle: "Las asignaciones y los argumentos conectan cada paso.",
    chip: "Criterio",
    content: (
      <>
        <ol className={`${styles.bullets} list-decimal`}>
          <li>¿De dónde viene el dato?</li>
          <li>¿A qué variable o propiedad se asigna?</li>
          <li>¿Qué condición puede cambiarlo o impedir que avance?</li>
          <li>¿Dónde se guarda o utiliza?</li>
          <li>¿Cómo llega al resultado final?</li>
        </ol>
        <p className={styles.sub}><code>quantity</code>, <code>requestedQuantity</code> y <code>Quantity</code> podrían representar el mismo dato. Sigue las asignaciones y los argumentos para comprobar la relación.</p>
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "La cantidad cambia al construir la entidad",
    subtitle: "El carrito está vacío y el producto tiene existencias suficientes.",
    chip: "Evidencia",
    content: (
      <>
        <p className={styles.sub}>El comportamiento acordado es que añadir tres unidades deje tres unidades de ese producto en el carrito. Esta es la solicitud:</p>
        <pre><code>{`POST /cart/items
Content-Type: application/json

{
  "productId": 37,
  "quantity": 3
}`}</code></pre>
        <p className={styles.sub}>El DTO representa la entrada. El endpoint pasa la cantidad al servicio como segundo argumento.</p>
        <pre><code>{`public record AddCartItemRequest(
    int ProductId,
    int Quantity);`}</code></pre>
        <pre><code>{`await _cartService.AddAsync(
    request.ProductId,
    request.Quantity);`}</code></pre>
        <p className={styles.sub}>Abre la implementación del método y sigue el parámetro hasta la entidad que recibe el repositorio.</p>
        <pre><code>{`public async Task AddAsync(int productId, int quantity)
{
    var item = new CartItem
    {
        ProductId = productId,
        Quantity = 1
    };

    await _repository.AddAsync(item);
}`}</code></pre>
        <table className={`${styles.sub} w-full border-separate border-spacing-2 text-left`}>
          <caption>Recorrido de la cantidad</caption>
          <thead>
            <tr><th scope="col">Punto</th><th scope="col">Valor</th></tr>
          </thead>
          <tbody>
            {quantityTrace.map(([point, quantity]) => (
              <tr key={point}><th scope="row">{point}</th><td>{quantity}</td></tr>
            ))}
          </tbody>
        </table>
        <p className={styles.sub}>El parámetro recibe <code>3</code>, pero la entidad se construye con <code>1</code>. Confirma que la petición ejecuta esta implementación y comprueba cómo el repositorio persiste la entidad. La corrección candidata es:</p>
        <pre><code>Quantity = quantity</code></pre>
        <p className={styles.sub}>Después, verifica el mismo recorrido antes y después del cambio, como en el <Link className="underline" href="/daily/201">día 201</Link>.</p>
      </>
    ),
  },
  {
    id: "backend",
    label: "4) Criterio backend",
    title: "Empieza donde conoces el valor",
    subtitle: "Una petición, una fila persistida o una respuesta sirven como punto de partida.",
    chip: "Backend",
    content: (
      <>
        <ol className={`${styles.bullets} list-decimal`}>
          <li>Abre el método que recibe el valor y revisa sus usos y asignaciones.</li>
          <li>Sigue solo las llamadas que lo transportan o lo afectan.</li>
          <li>Si llegas a una interfaz, identifica qué implementación usa la aplicación.</li>
          <li>Anota las transformaciones relevantes y usa un breakpoint u otra evidencia de ejecución para confirmar el camino de la petición.</li>
        </ol>
        <p className={styles.sub}>También puedes avanzar hacia atrás. Si la base de datos contiene <code>3</code> y la respuesta devuelve <code>1</code>, empieza por la construcción del DTO de salida y sigue el valor hasta la lectura.</p>
      </>
    ),
  },
  {
    id: "qa",
    label: "5) Mirada de QA",
    title: "Comprueba el valor en cada frontera",
    subtitle: "El contrato indica qué debe conservarse y qué debe transformarse.",
    chip: "QA",
    content: (
      <>
        <p className={styles.sub}>En este escenario, la cantidad debe conservarse. Otras operaciones pueden requerir normalizar espacios, convertir unidades o calcular un total. Comprueba cada transformación contra el comportamiento acordado.</p>
        <ol className={`${styles.bullets} list-decimal`}>
          <li>Con un carrito vacío, envía <code>quantity: 3</code> para apartarte del valor predeterminado.</li>
          <li>Verifica que la cantidad persistida para el producto sea <code>3</code>.</li>
          <li>Consulta el carrito de nuevo y comprueba que la cantidad devuelta también sea <code>3</code>.</li>
        </ol>
        <p className={styles.sub}>Probar siempre con <code>quantity: 1</code> habría ocultado el defecto.</p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "6) Mini reto",
    title: "La cantidad se guarda bien y sale mal",
    subtitle: "La solicitud envía 3, la base de datos contiene 3 y la respuesta devuelve 1.",
    chip: "Práctica",
    content: (
      <>
        <pre><code>{`return new CartItemResponse(
    item.ProductId,
    1);`}</code></pre>
        <p className={styles.sub}>¿Qué parte del recorrido revisarías primero? ¿Por qué cambiar el guardado dejaría intacta la causa observada?</p>
        <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p>Revisa el mapeo al DTO de respuesta y confirma que se ejecuta para esa consulta. Si <code>item.Quantity</code> vale <code>3</code> al llegar al mapeador, el segundo argumento fijo explica por qué se devuelve <code>1</code>. Usa <code>item.Quantity</code> en ese argumento y vuelve a comprobar la respuesta. Cambiar el guardado dejaría el valor fijo en la salida.</p>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "7) Cierre",
    title: "Regla mental",
    subtitle: "Una forma de orientarte en código desconocido.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}><strong>Elige un dato y sigue sus asignaciones hasta el resultado.</strong></blockquote>
        <p className={styles.sub}>Comprueba qué ocurre en cada frontera. Continúa en el día 215 para elegir nombres que eviten errores de interpretación.</p>
      </>
    ),
  },
];

export default function Daily214Client() {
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
              <div className={styles.brandSub}>Código · recorrido de un dato</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 213</Link>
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
                <div className={styles.badge}>Daily #214 • Production Backend</div>
                <h2 className={styles.title}>Leer código siguiendo un dato</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>5 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Lectura de código</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Rastrea el origen, las transformaciones y el destino de un valor para entender un flujo sin leer todo el proyecto.</p>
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
                <Link className={styles.pill} href="/daily/215">Día 215: nombres que evitan errores</Link>
                <Link className={styles.pill} href={previousLesson}>Día 213: acordar qué significa «terminado»</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 213</Link>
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
