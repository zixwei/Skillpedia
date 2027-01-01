# Artefacto de claude.ai y pieza única

Consulta de las fuentes: 2026-12-25. Un artefacto es una página que vive en claude.ai y se abre con un enlace.

## Cuál usar
- **`artefacto`** (varios archivos): si trabajas en Claude Code. Es más fácil corregir una parte después.
- **`una-pieza`** (un solo HTML): para el chat de claude.ai. Junta estilos y módulos sin comprimirlos, para que se
  puedan leer. No acepta fotos, modelos ni audios sueltos que el código cargue: ahí usa `artefacto`.

En los dos, three.js viene de jsDelivr con versión exacta. Todo lo demás viaja dentro.

## Publicar
1. Empaca con `--json` y toma `publicar.title`, `publicar.icon` y `publicar.files`.
2. Crea el artefacto con la herramienta disponible: con la de archivos, manda la lista tal cual; si solo acepta un
   HTML, empaca `una-pieza`. Lee antes la guía de la propia herramienta si la ofrece.
3. Ábrelo y juega. Si la pantalla se queda en «Preparando el juego», mira la consola del navegador.

Publicar desde Claude Code pide plan de pago y haber entrado con `/login`; con una llave de API no se puede. Si no hay
manera de publicar, entrega la carpeta y ofrece itch.io.
Fuente: https://code.claude.com/docs/en/artifacts

## Republicar
El enlace no cambia y quien lo tenga abierto recibe la versión nueva. Antes de cambiarlo, mira con quién está
compartido. Si es privado, adelante. Si ya lo ve alguien más, prueba en uno nuevo, enseña qué cambia y espera «sí».
Conserva los nombres con que se guardan ajustes y récords; si cambian, la gente pierde lo suyo.

## Lo que el empaquetador revisa
- Peso total hasta 16 MiB (nuestro presupuesto; hay vías que aceptan más) y 256 archivos.
- Nada de `alert`, `confirm`, `window.open`, marcos de otros sitios ni datos pedidos a otros servidores.
- Audio en MP3 o WAV e imágenes en PNG, JPEG o WebP. Con M4A, AVIF o HEIC, la gente de fuera no puede abrirlo.
- Descripción de hasta 600 caracteres. La lee cualquiera que abra la página: sin datos personales.

## Lo que hay que saber
- **Sonido y pantalla completa** empiezan con un toque en «Jugar», nunca solos.
- **Guardar:** el récord se queda en el navegador de cada quien y puede no estar. El juego abre igual. Para guardar en
  la nube existe la base de datos del artefacto, que pide sesión iniciada; es un cambio aparte.
- **Inclinar el teléfono** no funciona ahí. Usa la palanca en pantalla.
- **Instalarlo como app:** la app de Claude para computadora puede ponerle ventana e ícono propios. No sustituye a un
  programa para vender.

Lo que se comprobó aquí: las dos versiones abren en Chrome y dan el mismo estado que el original tras los mismos pasos.
La app móvil de Claude se da por no probada hasta que alguien lo abra ahí.
