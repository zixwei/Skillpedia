---
name: sensacion
description: >-
  ES: Afina cómo se siente controlar tu juego 3D. Traduce «pesado», «resbala», «flota», «no salta cuando aprieto»,
  «marea» o «los golpes no se sienten» a números concretos de movimiento, salto, cámara e impacto, te pone perillas para
  moverlos mientras juegas y cambia una sola a la vez. También elige cámara y controles según el género: teclado, mando
  y celular. Úsala cuando digan «se siente raro», «se siente pesado», «la cámara me marea», «el salto está feo», «que
  el golpe se sienta», «¿qué teclas uso?», aunque no digan «sensación». No es para algo roto que falla siempre igual
  (corregir) ni para enemigos y niveles (reglas-y-niveles). EN: Tunes game feel: movement, jump, camera, hit impact and
  controls per genre, one knob at a time while you play. Use when «it feels heavy», «it feels floaty», «the camera makes
  me dizzy», «hits have no weight».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# sensacion

Que se sienta bien no se decide leyendo código: se decide con la persona jugando dos minutos. Tú traduces lo que siente
a un número, mueves uno y vuelve a jugar.

## Reglas

1. **Lee antes:** `DISENO.md` (la acción principal y la sección «Medidas»), `juego/parametros.js`, `memoria/voz.md` y
   `memoria/aprendizajes.md`, si existen. Sin proyecto, ayuda igual y ofrece `empezar` una vez.
2. **Una perilla por vuelta.** Si cambias dos y mejora, no sabes cuál fue. Si empeora, regresa al valor anterior.
3. **Primero el control, luego los efectos.** Una sacudida no arregla un salto que no responde.
4. **Todo número vive en `parametros.js`,** con su unidad. Nada escondido dentro del código.
5. **Responder siempre.** Entre apretar y ver algo moverse no debe pasar tiempo que se note. El peso se da con
   arranque, frenado y animación, nunca ignorando el botón.
6. **Perdona a favor del jugador.** Salto un instante después de la orilla y un instante antes de caer: ya vienen en
   `gracia` y `memoria` (.12 s). Si un fallo se siente injusto, sube eso antes de facilitar el nivel.
7. **Menos movimiento manda.** Con ese ajuste no hay sacudida ni inclinación y las pausas de golpe duran la mitad.
   Nunca digas que el juego es «seguro para epilepsia»; di qué opciones trae.
8. **Tres niveles de impacto y no más:** leve, fuerte y final. Caminar, saltar y juntar no sacuden la cámara.
9. **El mando solo conoce `saltar`, `usar`, `correr` y `pausa`.** Golpear, disparar o abrir con mando es `usar`. Una
   acción nueva con tecla propia no existe en el mando: no la prometas.
10. **Cambiar el salto cambia los niveles.** Si tocas velocidad, altura o caída y hay `juego/niveles.js`, corre
    después el revisor de `reglas-y-niveles`.

## Pasos

1. **Oír el síntoma con sus palabras.** Pregunta qué estaba haciendo y qué esperaba que pasara. **Listo cuando** tienes
   una acción concreta: «al frenar en la orilla me caigo».

2. **Traducirlo.** Búscalo aquí; el detalle y los valores están en
   [references/sintomas-y-perillas.md](references/sintomas-y-perillas.md).

   | Dice | Mueve primero | Hacia |
   |---|---|---|
   | «pesado», «lento para responder» | `arranque` | bajar: .1 → .06 |
   | «resbala», «no frena» | `frenado` | bajar: .2 → .08 |
   | «flota», «como en la luna» | `tiempoCima`, luego `caida` | bajar una; subir la otra |
   | «cae como piedra» | `caida` | bajar: 1.7 → 1.4 |
   | «apreté y no saltó» | `gracia` y `memoria` | subir a .16 |
   | «marea» | `ahead` y la vuelta de la cámara | suavizar; apagar sacudida |
   | «no veo a dónde voy» | `distance`, `up` | subir |
   | «los golpes no se sienten» | impacto `fuerte` y su sonido | agregar, no exagerar |

   **Listo cuando** elegiste **una** perilla y dijiste por qué.

3. **Poner las perillas.** Copia `assets/perillas.js` a `juego/` y agrega en `juego.js`:

   ```js
   import { crearPerillas } from './perillas.js';
   const perillas = crearPerillas({ movimiento: () => nivel.quien.A, camara: P.camara });
   ```

   Con la tecla T se abre el panel. Al reiniciar partida se pierden los cambios: llama `perillas.aplicar()` después de
   `empezar()`. **Listo cuando** mover «Velocidad» cambia al personaje en ese momento.

4. **Dos minutos jugando.** Pide que juegue y que mueva solo la perilla elegida. No expliques ni justifiques mientras
   juega. **Listo cuando** dijo «así» o pasaron tres vueltas sin mejora; entonces el síntoma era otro: vuelve al 1.

5. **Fijar los números.** El botón «Ver lo que cambié» da el texto para `parametros.js`. Copia lo mismo a «Medidas» de
   `DISENO.md`. **Listo cuando** al recargar se siente igual sin abrir el panel.

6. **Cámara.** Elige por género con [references/camaras.md](references/camaras.md). **Listo cuando** se ve al personaje,
   lo que lo amenaza y a dónde va, en horizontal y en vertical.

7. **Impacto.** Si hay golpes, copia `assets/impacto.js` a `juego/` y conéctalo con
   [references/impacto.md](references/impacto.md). **Listo cuando** diez golpes seguidos no congelan ni marean.

8. **Controles.** Revisa teclado, mando y dedo con
   [references/controles-por-genero.md](references/controles-por-genero.md). **Listo cuando** la acción principal sale
   con un solo dedo o tecla y la pantalla de inicio dice cuál es.

9. **Quitar las perillas y entregar.** Borra `juego/perillas.js` y sus dos líneas: no van en el paquete. Da este recibo
   y cierra con «¿lo apruebas?».

   ```text
   Síntoma: «resbala al llegar a la orilla»
   Cambié: frenado .20 → .08
   Probado por: la persona, 2 minutos
   Revisado después: niveles 3 de 3 pasan
   ```

   Con «sí», una línea en `memoria/bitacora.md`; si dijo un gusto que vale para siempre («me gusta rápido»), propón
   anotarlo en `memoria/aprendizajes.md`. **Listo cuando** respondió.

## Cuándo leer más

- [references/sintomas-y-perillas.md](references/sintomas-y-perillas.md): cada queja con su número, y cinco tactos
  completos medidos.
- [references/camaras.md](references/camaras.md): detrás, desde los ojos, arriba, de lado y fija; qué hacer si marea.
- [references/impacto.md](references/impacto.md): pausas, sacudida con tope y cómo conectarlas.
- [references/controles-por-genero.md](references/controles-por-genero.md): teclas, mando y botones del celular.

## Qué NO hace

- No arregla errores que se repiten siempre igual (skill `corregir`).
- No diseña niveles ni rivales (skill `reglas-y-niveles`) ni crea los sonidos (skill `sonido`).
- No decide por la persona qué se siente bien: propone y ella juega.
- No simula autos con suspensión ni cuerpos que se derrumban; el motor no trae biblioteca de física.
