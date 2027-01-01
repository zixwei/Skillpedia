# Web e itch.io

Consulta de las fuentes: 2026-12-25.

## Verlo en tu computadora
Un juego con módulos no abre con doble clic; necesita un servidor. Desde `salida/web` corre `npx --yes http-server -c-1`
(se descarga, pide permiso) o el de la skill `construir-fase`, y abre la dirección que aparece.

## itch.io
El empaquetador ya revisó los topes del ZIP extraído: 1,000 archivos, 500 MB en total, 200 MB por archivo y rutas de
240 caracteres. También rutas con «/» inicial y mayúsculas distintas, que en tu computadora pasan y ahí fallan.
Fuente: https://itch.io/docs/creators/html5

A mano, sin instalar nada:
1. La persona crea su cuenta y elige «Upload new project».
2. Tipo de proyecto: HTML. Sube `salida/<juego>-web-<versión>.zip` y marca que se juega en el navegador.
3. Tamaño 1280 × 720 y botón de pantalla completa. «Mobile Friendly» solo si lo probaron con el dedo.
4. Lo deja en borrador, lo juega ahí mismo y decide cuándo hacerlo público.

Con `butler` (el programa de itch.io para subir):
1. La persona entra con `butler login` en su terminal.
2. Ensayo: `butler push --dry-run salida/web usuario/juego:html5`.
3. Con su «sí»: `butler push salida/web usuario/juego:html5 --userversion 1.0.0`.
4. La primera vez, ella marca el canal como jugable en el navegador.

Subir no cuesta. Si lo vende, elige qué parte se queda itch.io.
Fuentes: https://itch.io/docs/butler/pushing.html · https://itch.io/docs/creators/faq

## Declarar el uso de IA
itch.io pregunta si el proyecto tiene material de IA generativa y separa gráficos, sonido, texto y código. Contesta la
persona, con la verdad. Para un juego hecho con este arquitecto:

| Parte | Qué marcar |
|---|---|
| Código | Sí: lo escribió Claude |
| Texto e historia | Sí, si Claude los escribió o los redactó |
| Gráficos | Sí, si hay imágenes, texturas o modelos salidos de un generador |
| Sonido | Sí, si hay música, voces o efectos salidos de un generador |

Un árbol que el programa dibuja con una fórmula no cuenta como gráfico generado; la fórmula que escribió Claude sí
cuenta como código. Revisa `recursos/REGISTRO.md`, columna «IA», y ante la duda, declara.
Fuentes: https://itch.io/docs/creators/quality-guidelines · https://itch.io/t/4309690/generative-ai-disclosure-tagging

## Otros sitios
- **GitHub Pages:** bueno para un portafolio. Sitio de hasta 1 GB; no es para negocios en línea.
  https://docs.github.com/pages/getting-started-with-github-pages/github-pages-limits
- **Cloudflare Pages:** bueno con dominio propio. Gratis hasta 20,000 archivos de 25 MiB.
  https://developers.cloudflare.com/pages/platform/limits/

Los dos dejan el juego público. Antes de subir, el bloque del paso 6 y su «sí».

## Con o sin internet
La versión normal pide three.js a jsDelivr. Con `--sin-red` todo va en la carpeta: usa esa si el juego va en una feria,
una escuela o un sitio que bloquea otros servidores.
