# Modern Web Guidance en Codex: del consejo a la prueba

**Duración** · 5 minutos

**Objetivo** · Usar la guía de Google para elegir un patrón web y convertirlo en una comprobación de QA.

## El problema

En Habité quieres animar la portada. El cambio se ve bien en tu navegador, pero alguien que activa la opción de reducir el movimiento sigue viendo la misma animación. Si tu revisión termina en «se ve bien en Chrome», ese caso pasa desapercibido.

## Qué aporta Modern Web Guidance

Es un conjunto de guías que Codex puede consultar al trabajar con HTML, CSS y APIs web. Incluye patrones de accesibilidad y datos de compatibilidad de **Baseline**, que resume el soporte de funciones en los navegadores principales. Si el proyecto tiene un objetivo de compatibilidad concreto, Google documenta cómo declararlo en `AGENTS.md`.

## Instalar y comprobar

Desde una terminal local con Codex CLI, ejecuta estos comandos. El primero registra el catálogo de Google y el segundo instala el plugin desde ese catálogo.

```bash
codex plugin marketplace add GoogleChrome/modern-web-guidance
codex plugin add modern-web-guidance@googlechrome
codex plugin list --marketplace googlechrome
```

Comprueba que la lista muestre `modern-web-guidance` como instalado y abre una sesión nueva de Codex en el proyecto. En la sesión administrada que usamos para probar el comando, el primer paso falló con `Read-only file system` porque `~/.codex` estaba montado en solo lectura. El listado confirmó que el plugin no se instaló allí.

## Ejercicio con Habité

Abre Codex desde el proyecto y pega este prompt.

> Usa Modern Web Guidance para revisar la animación de entrada de la portada. Propón un cambio que respete `prefers-reduced-motion`, explique la compatibilidad del CSS y mantenga visible el título si la animación no se ejecuta. Incluye los pasos para comprobarlo en el navegador.

Un patrón posible es dejar el contenido visible desde el principio y activar la animación únicamente cuando el navegador indica que el usuario no ha pedido reducir el movimiento.

```css
@media (prefers-reduced-motion: no-preference) {
  .hero-title {
    animation: hero-enter 300ms ease-out;
  }
}

@keyframes hero-enter {
  from { transform: translateY(0.75rem); }
  to { transform: translateY(0); }
}
```

## Compruébalo como QA

1. Con la preferencia normal, recarga la página y confirma que el título se anima y sigue visible al terminar.
2. Emula `prefers-reduced-motion: reduce` en DevTools y vuelve a cargar. El título debe seguir visible y aparecer sin desplazamiento.

Puedes hacer estas dos comprobaciones a mano. Si quieres que Codex interactúe con el navegador, **Chrome DevTools MCP** le da acceso a una sesión de Chrome. Para comprobar compatibilidad con otros navegadores, repite la prueba en los que tu proyecto se compromete a soportar.

**Mini reto** · Aplica el mismo criterio a una tarjeta del catálogo. Escribe el resultado esperado para ambas preferencias antes de probarla.

## Fuentes

- [Instalación y Baseline en Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/get-started)
- [Chrome DevTools para agentes](https://developer.chrome.com/docs/devtools/agents)
