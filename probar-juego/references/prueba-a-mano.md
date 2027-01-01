<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Prueba a mano

Para cuando no hay Playwright, o para un teléfono de verdad. Toma unos diez minutos. Quien prueba lee cada paso en voz
alta y contesta «sí», «no» o «no sé». Un «no sé» se anota como «NO MEDIDO».

## Abrir el juego
Con doble clic en `index.html` no abre: el navegador bloquea los archivos sueltos. Sirve la carpeta en tu computadora:

```bash
npx --yes serve juego
```
La primera vez descarga una herramienta gratuita, así que pide permiso antes. Abre la dirección que muestra (empieza
con `http://localhost`). Se cierra con Ctrl + C.

## Guion de diez minutos

| # | Haz esto | Debe pasar |
|---|---|---|
| 1 | Abre el juego y espera | aparece el título; ya no dice «Preparando» |
| 2 | Abre la consola: F12, o Cmd + Opción + J en Mac | no hay líneas rojas |
| 3 | Empieza sin leer instrucciones | entiendes qué hacer en diez segundos |
| 4 | Muévete en todas direcciones y salta | responde al momento; la cámara no se mete en nada |
| 5 | Empuja contra muros, rocas y orillas | no te atoras ni los atraviesas |
| 6 | Pausa, espera cinco segundos y sigue | el tiempo no avanzó |
| 7 | Gana | el juego te lo dice y ofrece jugar otra vez |
| 8 | Pierde a propósito | también te lo dice |
| 9 | Vuelve a empezar cinco veces seguidas | cada vez arranca igual de rápido |
| 10 | Cambia los ajustes y recarga la página | se acuerda de ellos |
| 11 | Juega sin ratón: Tab, Enter, flechas y Escape | llegas a todo y ves dónde estás parado |
| 12 | Cambia a otra pestaña y regresa | el juego quedó en pausa |

## Ver los números tú mismo
En la consola (paso 2), escribe después de jugar:

```js
__juego.info()    // geometrias y texturas: anótalas
__juego.estado()  // ningún valor debe decir NaN
```
Reinicia cinco veces desde el juego y repite `__juego.info()` en el mismo momento de la partida. Si geometrías o
texturas suben en cada vuelta, hay una fuga de memoria.

## Destellos y vista
- Provoca lo más intenso: golpes, rayos, explosiones, el final. ¿Algo grande parpadea más de tres veces en un segundo?
  Graba la pantalla y cuenta despacio. Si dudas, bájalo.
- **No le pidas esta prueba a alguien con epilepsia fotosensible** (crisis que se disparan con luces que parpadean).
- Aléjate dos pasos: ¿todavía lees el tiempo y los avisos?
- Prende «Menos movimiento» y «Menos destellos»: ¿se nota la diferencia?

## En el teléfono
- Vertical y horizontal: nada cortado, nada debajo de la cámara ni de la barra del teléfono.
- Los botones se alcanzan con los pulgares y no se tapan entre sí.
- Mover y saltar a la vez, con dos dedos.
- Tres minutos seguidos: ¿tirones?, ¿se calienta?

## Cómo se reporta
```text
Aparato y navegador: <modelo, versión>
Pasos que sí: <números>
Pasos que no: <número y qué pasó>
No sé: <números>
Lo que dijo quien jugó: «<sus palabras>»
```
Esta prueba no sustituye a la automática al cerrar: si no se pudo correr, el informe lo dice.
