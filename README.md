# Backend Knowledge Lab

Repositorio de aprendizaje backend construido con **Next.js + TypeScript**.  
El objetivo es documentar conocimiento técnico en formato de clases diarias y notas prácticas sobre arquitectura, APIs, resiliencia, seguridad y operación en producción.

## Objetivos

- Publicar una lección diaria (`/daily/:day`) con enfoque práctico.
- Consolidar conceptos backend en español.
- Mantener una base de conocimiento navegable, incremental y reutilizable.
- Combinar contenido de estudio con enfoque de ingeniería real.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules
- Node.js (scripts de scaffolding)

## Cliente HTTP

En `/Postman`, pulsa **Enviar** para consultar un recurso de JSONPlaceholder. Prueba también `POST https://jsonplaceholder.typicode.com/posts` con cuerpo JSON `{"title":"demo"}` y estado esperado `201`. El servicio simula la escritura. Los atajos son Ctrl + Enter o ⌘ + Enter.

- Params añade pares a la URL. En Variables define `baseUrl` o `token` y usa `{{baseUrl}}` o `{{token}}` en el editor. Los valores y las últimas 25 peticiones con respuesta permanecen en memoria hasta recargar.
- Guardar conserva la plantilla localmente en texto plano. Excluye archivos y el secreto literal de Auth. Revisa URL, cabeceras, campos y cuerpo antes de guardar, sobre todo tras importar cURL. Usa variables para cualquier dato sensible.
- La petición viaja directamente desde el navegador hasta la API. Configura CORS para el origen de la web, los métodos y las cabeceras necesarias. El navegador puede bloquear contenido mixto, cabeceras reservadas, cookies o redirecciones. Solo se muestran cabeceras accesibles a JavaScript.
- Copiar cURL incluye los valores resueltos. Comprueba el destino y el comando antes de ejecutarlo o compartirlo. La conversión cubre URL, método, cabeceras y cuerpo de texto. No reproduce cookies del navegador, archivos ni los ajustes de transporte.

Ejecuta `npx vitest run app/Postman` para probar la preparación de las peticiones sin acceso a Internet.

## Dashboard Logística Comercial

La ruta `/dashboard` procesa localmente un control logístico en formato `.xlsx` y genera una vista ejecutiva de vehículos, inventarios, consignaciones, cargas y calidad de datos. El archivo no se envía al servidor.

## Estructura del proyecto

```txt
app/
  daily/
    page.tsx                 # Calendario / archivo de lecciones
    daily-calendar-client.tsx
    [numero]/
      page.tsx               # Metadata y entrada de cada lección
      dailyNN-client.tsx     # Contenido de la lección
  atlas/                     # Notas/temas de referencia técnica
  rest-lite/                 # Sección dedicada a REST (versión ligera)
scripts/
  scaffold-daily.mjs         # Generador de nuevas lecciones
commits_con_fechas.txt       # Fuente para mapear lecciones publicadas por fecha
