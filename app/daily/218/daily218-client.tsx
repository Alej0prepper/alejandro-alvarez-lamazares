"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import styles from "../daily-lesson.module.css";

const previousLesson = "/daily/217";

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
    title: "La vista previa cambia el carrito original",
    subtitle: "El artículo tenía 2 unidades. Al simular 5, el original también muestra 5.",
    chip: "Síntoma",
    content: (
      <>
        <p className={styles.sub}>Quieres mostrar una cantidad distinta antes de confirmar el cambio. Creas una variable llamada <code>preview</code>, ajustas su cantidad y observas que <code>original</code> también cambió.</p>
        <p className={styles.sub}>El cambio ya es visible en memoria antes de guardar en la base de datos. Para encontrar la causa, revisa cómo se creó <code>preview</code>.</p>
      </>
    ),
  },
  {
    id: "idea",
    label: "2) La idea clave",
    title: "Dos variables pueden acceder al mismo objeto",
    subtitle: "Un objeto es mutable si su estado puede cambiar después de crearlo.",
    chip: "Referencias",
    content: (
      <>
        <pre><code>{`var preview = original;`}</code></pre>
        <p className={styles.sub}>En C#, las clases son tipos de referencia. Si <code>original</code> contiene la referencia a una instancia, la asignación copia esa referencia. Ambas variables apuntan al mismo objeto, así que las modificaciones son visibles desde cualquiera de ellas.</p>
      </>
    ),
  },
  {
    id: "example",
    label: "3) Ejemplo en .NET",
    title: "Comprueba qué instancia se modifica",
    subtitle: "ReferenceEquals permite comprobar si dos referencias apuntan al mismo objeto.",
    chip: ".NET",
    content: (
      <>
        <pre><code>{`public class CartItem
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
}`}</code></pre>
        <pre><code>{`var original = new CartItem
{
    ProductId = 37,
    Quantity = 2
};

var preview = original;
preview.Quantity = 5;

Console.WriteLine(object.ReferenceEquals(original, preview)); // True
Console.WriteLine(original.Quantity); // 5
Console.WriteLine(preview.Quantity);  // 5`}</code></pre>
        <p className={styles.sub}>Una secuencia de instrucciones basta para reproducir el cambio. La asignación comparte la instancia y la escritura modifica su propiedad <code>Quantity</code>.</p>
      </>
    ),
  },
  {
    id: "copy",
    label: "4) Resultado independiente",
    title: "Crea una instancia para la vista previa",
    subtitle: "Vuelve a partir de un artículo original con 2 unidades.",
    chip: "Aislamiento",
    content: (
      <>
        <pre><code>{`var preview = new CartItem
{
    ProductId = original.ProductId,
    Quantity = original.Quantity
};

preview.Quantity = 5;

Console.WriteLine(object.ReferenceEquals(original, preview)); // False
Console.WriteLine(original.Quantity); // 2
Console.WriteLine(preview.Quantity);  // 5`}</code></pre>
        <p className={styles.sub}>Como ambas propiedades son <code>int</code>, copiar sus valores basta para aislar esta vista previa. También puedes encapsular la operación en una función que devuelva una instancia nueva.</p>
        <pre><code>{`public static CartItem PreviewQuantity(
    CartItem original,
    int requestedQuantity)
{
    return new CartItem
    {
        ProductId = original.ProductId,
        Quantity = requestedQuantity
    };
}`}</code></pre>
        <p className={styles.sub}>Suponemos que las entradas ya son válidas. Como en el día 217, el método recibe los datos que necesita. Aquí los usa para construir el resultado y deja intacto el objeto recibido.</p>
      </>
    ),
  },
  {
    id: "backend",
    label: "5) Criterio backend",
    title: "Identifica qué partes deben ser independientes",
    subtitle: "Una copia superficial puede compartir objetos anidados.",
    chip: "Backend",
    content: (
      <>
        <p className={styles.sub}>Supón que <code>original</code> es un pedido con una dirección ya asignada y que la dirección es una instancia de una clase mutable.</p>
        <pre><code>{`var preview = new Order
{
    Address = original.Address
};

preview.Address.City = "Ciudad B";
Console.WriteLine(original.Address.City); // Ciudad B`}</code></pre>
        <p className={styles.sub}>Los dos pedidos son instancias distintas y comparten la dirección. Una lista nueva construida con los mismos objetos puede compartir sus elementos de la misma manera.</p>
        <p className={styles.sub}>Si la vista previa permite editar la dirección de forma aislada, crea también una instancia de la dirección. Si el objeto anidado es inmutable, ambas vistas pueden compartirlo de forma segura. En una actualización intencional, deja claro quién puede modificar el objeto y qué consumidores observarán el cambio.</p>
      </>
    ),
  },
  {
    id: "qa",
    label: "6) Mirada de QA",
    title: "Verifica el resultado y el estado de la entrada",
    subtitle: "Una vista previa aislada conserva el original incluso si el resultado se edita después.",
    chip: "QA",
    content: (
      <>
        <p className={styles.sub}>En esta prueba de xUnit, el resultado debe representar el mismo producto con la cantidad solicitada.</p>
        <pre><code>{`var original = new CartItem { ProductId = 37, Quantity = 2 };

var preview = PreviewQuantity(original, 5);

Assert.Equal(37, preview.ProductId);
Assert.Equal(5, preview.Quantity);
Assert.Equal(37, original.ProductId);
Assert.Equal(2, original.Quantity);

preview.Quantity = 7;
Assert.Equal(2, original.Quantity);`}</code></pre>
        <p className={styles.sub}>Aplica la misma comprobación a cada dato mutable que deba quedar aislado. Por ejemplo, cambia la ciudad de la dirección devuelta y verifica que el pedido original conserva su ciudad.</p>
      </>
    ),
  },
  {
    id: "challenge",
    label: "7) Mini reto",
    title: "Sigue un producto a través de dos listas",
    subtitle: "La segunda lista se crea con los mismos productos que la primera.",
    chip: "Práctica",
    content: (
      <>
        <p className={styles.sub}>Cambias el precio de un producto desde la segunda lista. ¿Qué comprobarías para saber si ese cambio también se observa desde la primera?</p>
        <details className={styles.proDetails}>
          <summary>Ver una posible respuesta</summary>
          <div className={styles.proBody}>
            <p className={styles.sub}>Encuentra el mismo producto en cada lista y usa <code>ReferenceEquals</code> sobre los dos elementos. Si ambos apuntan a la misma instancia, una escritura en su propiedad de precio será visible desde las dos listas. Guarda el precio anterior y lee el precio desde la primera lista después de modificarlo desde la segunda.</p>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "closing",
    label: "8) Cierre",
    title: "Regla mental",
    subtitle: "Revisa qué instancias comparten las variables antes de cambiar su estado.",
    chip: "Aprendizaje",
    content: (
      <>
        <blockquote className={styles.quote}><strong>Copiar una referencia da acceso al mismo objeto.</strong></blockquote>
        <p className={styles.sub}>En el día 219 veremos cómo representar estados válidos mediante tipos para reducir las combinaciones contradictorias.</p>
      </>
    ),
  },
];

export default function Daily218Client() {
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
              <div className={styles.brandSub}>Código · estado mutable</div>
            </div>
          </div>
          <nav className={styles.nav} aria-label="Navegación">
            <Link className={styles.pill} href="/daily">Archivo</Link>
            <Link className={styles.pill} href="/calendar">Calendario</Link>
          </nav>
          <div className={styles.actions}>
            <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 217</Link>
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
                <div className={styles.badge}>Daily #218 • Production Backend</div>
                <h2 className={styles.title}>Mutabilidad y referencias compartidas</h2>
                <div className={styles.meta} aria-label="Metadatos">
                  <span className={`${styles.chip} ${styles.chipOk}`}>5 min</span>
                  <span className={styles.chip}>Nivel: intermedio</span>
                  <span className={`${styles.chip} ${styles.chipPro}`}>Referencias</span>
                  <span className={styles.chip}>.NET</span>
                  <span className={styles.chip}>QA</span>
                </div>
                <p className={styles.lead}>Reconoce cuándo dos variables apuntan al mismo objeto y evita modificaciones inesperadas.</p>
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
                <Link className={styles.pill} href="/daily/220">Día 220: complejidad algorítmica con un problema cotidiano</Link>
              </div>
              <div className={styles.footerNav}>
                <Link className={styles.btn} href={previousLesson}><span className={styles.kbd}>←</span> Día 217</Link>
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
