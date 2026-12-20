# Auditoría UX y Rediseño — Tienda TECSUP

- *Pantalla auditada:*`tienda-tecsup` (`index.html`, `estilos.css`, `script.js`)
- *Rama de trabajo:* `fix-enlace-estilos`
- *Objetivo:* Cumplir las cinco heurísticas, las leyes de Fitts, Hick y Miller, la prevención de errores, los mensajes visibles, la cancelación/deshacer de acciones destructivas, el uso por teclado y un puntaje de Accesibilidad de 90+ en Lighthouse.

## Capturas de Lighthouse (Antes y Después)

- *Antes (Accesibilidad):* `[Pega aquí tu captura del antes]`
- *Después (Accesibilidad — 90+):* `[Pega aquí tu captura del después]`

## Tabla de las cinco heurísticas

| Heurística | Problema que tenía la pantalla original | Solución que aplicaste en el rediseño |
| :--- | :--- | :--- |
| 1. Visibilidad del estado del sistema | No había mensajes de confirmación ni retroalimentación al cargar o modificar el carrito. | Se agregó una región con `role="status"` y `aria-live="polite"` para mostrar mensajes visibles tras cada acción (ej. «Producto agregado», «Eliminación cancelada», «Producto restaurado»). |
| 2. Prevención de errores | No existía validación de entradas ni bloqueo de envíos vacíos o inválidos. | Se impide agregar productos vacíos o con precio/cantidad no válidos `(trim()`, validación en tiempo real y botón deshabilitado hasta cumplir los requisitos). |
| 3. Control y libertad del usuario | No había forma de cancelar o deshacer una eliminación o vaciado de datos. | Se añadió una barra de confirmación con *Cancelar* y un botón *Deshacer eliminación* para recuperar el último ítem borrado. |
| 4. Consistencia y estándares | El `<link>` apuntaba a `estilo.css` mientras el archivo real era `estilos.css`; había colores fijos sin `:root` ni espaciado uniforme. | Se corrigió la ruta a `estilos.css`, se definieron variables CSS en `:root`, un solo `<h1>` y espaciado consistente. |
| 5. Diseño estético y minimalista | Tabla básica sin estructura semántica completa, sin foco visible ni separación clara de acciones. | Se organizó la interfaz con `<main>`, `<section>`, `<label>`, `alt`, botones de al menos `44px`, contraste `>= 4.5:1` y `:focus-visible`. |

## Cambios justificados por leyes UX

- *Ley de Fitts:* Los botones principales y de fila tienen altura mínima de `44px` y áreas de clic amplias, reduciendo el esfuerzo y el tiempo de puntero.
- *Ley de Hick:* Se simplificó el alta a tres campos esenciales y se separaron las acciones secundarias (*Deshacer eliminación* y *Restablecer*) para disminuir la carga de decisión.
- *Ley de Miller:* La información se dividió en bloques cortos (formulario, estado, tabla con subtotal y total general) para facilitar su lectura.

## Observaciones y conclusiones

- Al auditar primero se detectaron fallos reales como el enlace roto a `estilos.css` y el cálculo del total sin multiplicar por cantidad.
- La combinación de validación preventiva, mensajes visibles y cancelación/deshacer mejora tanto la usabilidad como la navegación solo con `Tab` y `Enter`.