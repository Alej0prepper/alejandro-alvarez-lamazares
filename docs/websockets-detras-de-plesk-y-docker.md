# WebSockets detrás de Plesk y Docker

**Mini clase de 5 minutos · DevOps y QA**

**Objetivo.** Entender cuándo usar un WebSocket, configurarlo detrás de nginx en Plesk y comprobar que un evento llega hasta la pantalla.

## El problema

El pedido ya se está preparando. En la pantalla del cliente sigue diciendo **Pendiente**. El operador guardó el cambio y, si el cliente recarga, aparece **Preparando**. ¿Cómo se entera esa pantalla de algo que ocurrió en otro navegador?

## Qué es un WebSocket y para qué sirve

Un **WebSocket** es un protocolo que permite mantener abierta una conexión entre el cliente y el servidor. Una vez establecida, **cualquiera de los dos puede enviar mensajes en cualquier momento**. En la tienda, el navegador se suscribe a los cambios del pedido y el servidor le envía un mensaje cuando cambia el estado. La pantalla puede actualizarse en ese momento.

La misma idea sirve para un chat que recibe mensajes, un mapa que muestra la posición de un repartidor o un documento donde varias personas editan a la vez. En todos esos casos, lo que ocurre en un extremo de la conexión debe verse enseguida en el otro.

En nuestro escenario, la tienda ya tiene ese canal, pero la conexión se queda en el intento. Para reproducirlo en un entorno de práctica, usa una app con WebSockets y deja desactivada la opción **Support WebSocket traffic** en la regla Docker. Abre **DevTools → Network → WS** y comprueba que el intento no completa el cambio de protocolo.

## Qué ocurre entre el navegador y Docker

En el entorno ficticio, nginx recibe las peticiones del sitio y aplica la regla Docker para la ruta `/`.

| Tramo | Destino |
| --- | --- |
| Navegador → nginx | `tienda.example.com:443` |
| nginx → puerto publicado en el host | `18080` |
| Docker → aplicación dentro del contenedor | `tienda-web:8080` |

En un handshake HTTP/1.1, el navegador solicita cambiar a WebSocket. El proxy debe reenviar `Upgrade: websocket` y `Connection: upgrade` al backend, porque esos encabezados se gestionan en cada salto. Si el backend acepta, devuelve `101 Switching Protocols` y la conexión queda abierta para enviar y recibir mensajes. Por eso la página y las peticiones HTTPS normales pueden funcionar mientras falla el canal en tiempo real. [Documentación de nginx](https://nginx.org/en/docs/http/websocket.html)

## La solución

En **Plesk → tienda.example.com → Docker Proxy Rules**, edita la regla de `/` que apunta a `tienda-web`. Activa **Support WebSocket traffic** y guarda. Plesk configura el reenvío de los encabezados en el bloque nginx que usa esa regla. El cliente se conecta con `wss://` por el mismo puerto público `443`. [Ejemplo de configuración generada por Plesk](https://www.layershift.com/kb/managed-vps/docker/docker-on-plesk#docker-proxy-rules)

## Caso de prueba · El cliente recibe el cambio de estado sin recargar

**Precondiciones.** Existe un pedido de prueba en **Pendiente**. Hay una sesión de cliente que puede verlo y otra de operador que puede cambiar su estado. La aplicación del escenario publica ese cambio por WebSocket.

| Paso | Resultado esperado |
| --- | --- |
| 1. En la sesión del cliente, abre **DevTools → Network → WS** y carga la vista del pedido. | Aparece una conexión `wss://` al dominio esperado. El handshake HTTP/1.1 muestra `101 Switching Protocols`. |
| 2. Desde la otra sesión, cambia el pedido a **Preparando**. | En **Messages**, aparece un mensaje entrante para ese pedido, por ejemplo `{"orderId":42,"status":"preparing"}` si el pedido de prueba tiene ID 42. |
| 3. Vuelve a la primera sesión sin recargar. | La vista muestra **Preparando**. |

**Diagnóstico de QA.** Si falla el primer paso, revisa la URL real del WebSocket y la regla que la atiende. Si hay `101` pero el evento no llega, revisa la suscripción del cliente y la publicación del evento en el backend. Si el evento llega y la vista sigue igual, revisa cómo el frontend lo aplica. [Inspección de mensajes en Chrome DevTools](https://developer.chrome.com/docs/devtools/network/reference#websocket)

**Mini reto.** El navegador obtiene `101` y recibe el mensaje del pedido correcto, pero la pantalla sigue mostrando **Pendiente**. ¿Dónde pondrías el primer punto de interrupción? En el manejador del mensaje del frontend. Desde ahí puedes seguir el valor `preparing` hasta el estado que usa la vista.
