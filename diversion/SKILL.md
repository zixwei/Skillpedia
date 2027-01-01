---
name: diversion
description: >-
  ES: Revisa si tu juego 3D da ganas de jugarlo antes de gastar tiempo en hacerlo bonito. Escribe contigo qué emoción
  busca y qué regla la provoca, qué decide el jugador y qué le cuesta, por qué jugaría otra vez y dónde se puede aburrir;
  busca opciones que ganan siempre y prueba el juego en cajas grises. Úsala cuando digan «¿mi juego es divertido?», «está
  aburrido», «le falta algo», «nadie lo juega dos veces», «siempre se gana igual», «esta arma es la mejor siempre»,
  «equilibra las opciones», aunque no digan «diversión». No es para que el control se sienta mejor (sensacion) ni para
  agregar enemigos o niveles (reglas-y-niveles). EN: Checks whether a 3D game is worth playing before polishing it:
  meaningful choices, dominant options, replay reasons, graybox test. Use when «is my game fun», «it's boring», «one
  option always wins», «balance my game».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# diversion

Un juego bonito que no pide decidir nada se deja en dos minutos. Aquí se encuentra eso cuando arreglarlo cuesta un
renglón, no una semana. Tú preparas y buscas huecos; si divierte, lo dice la persona jugando.

## Reglas

1. **Lee antes:** `DISENO.md`, `DIVERSION.md`, `ESTADO.md` y `memoria/voz.md`, si existen. Sin proyecto, ayuda con lo que
   te cuenten y ofrece `empezar` una vez.
2. **Sin respuestas no se construye.** `DIVERSION.md` se contesta en la fase 3 y la prueba gris en la 6; las dos tareas de
   `tareas.json` lo revisan con el script. No marques una respuesta que la persona no aprobó.
3. **Primero la emoción, luego la regla.** Si la emoción solo la provoca la música o la niebla, falta una regla.
4. **Decidir es ganar algo a cambio de algo.** Cada opción lleva qué gana, qué cuesta y en qué situación conviene. Ir a
   donde apunta la flecha no es una decisión.
5. **Ninguna opción gana siempre.** Si una conviene en todos los casos, dale un costo; si una no conviene nunca, dale algo
   propio o quítala.
6. **Arregla con lo que ya existe.** Antes de agregar un sistema, cambia el costo, el momento o la información de uno que
   ya está. Lo nuevo entra solo si sale algo del mismo tamaño.
7. **Sin trucos.** No castiga por no volver, no obliga a repetir por repetir, no cobra por saltar esperas y no pide
   invitar gente. Si la persona lo quiere, explica el costo para quien juega y ofrece otra razón para volver.
8. **No prometas diversión.** Ni el script ni los robots la miden, y tres personas no dan un porcentaje. Di qué viste y a
   cuántos.

## Pasos

### En el plan (fase 3)

1. **Crear la hoja.** `node "${CLAUDE_SKILL_DIR}/scripts/revisar-diversion.mjs" --nueva` (con `--tipo escena` si solo se
   mira). **Listo cuando** existe `DIVERSION.md`.
2. **Proponer respuestas.** Con lo que ya dijo la persona, llena tú un borrador y enséñale tres cosas en un mensaje: la
   emoción con su regla, las decisiones y dónde crees que se va a aburrir. No le hagas llenar la tabla.
   **Listo cuando** corrigió o dijo «sí».
3. **Buscar la opción que gana siempre.** Pon las opciones contra las situaciones en `pruebas/opciones.json` y corre
   `node "${CLAUDE_SKILL_DIR}/scripts/equilibrio.mjs" --tabla pruebas/opciones.json` (con `--rivales` si el otro también
   elige). Cómo llenarla: [references/decisiones.md](references/decisiones.md). **Listo cuando** sale 0 o cambiaste la
   regla que lo impedía.
4. **Revisar.** `node "${CLAUDE_SKILL_DIR}/scripts/revisar-diversion.mjs"`. **Listo cuando** sale 0.

### Con las cajas grises (fase 6)

5. **Poner a jugar a robots tontos.** Escribe `pruebas/estrategias.mjs` con una forma que nunca decide y una que sí, y corre
   `node "${CLAUDE_SKILL_DIR}/scripts/estrategias.mjs" --juego juego`. **Listo cuando** decidir rinde más que no decidir.
6. **Que juegue la persona, sin gráficos.** Sigue [references/prueba-gris.md](references/prueba-gris.md): dos minutos, tú
   callado, y al final miras si pide otra. **Listo cuando** la sección «Prueba en cajas grises» tiene sus palabras.
7. **Dar el veredicto.** «Sigue» o «cambia». Con «cambia», ajusta una regla y repite desde el 5. Revisa con
   `node "${CLAUDE_SKILL_DIR}/scripts/revisar-diversion.mjs" --gris`. **Listo cuando** sale 0 y la persona dijo «sí».

### Cuando el juego ya está hecho

Juega o lee sus reglas, llena `DIVERSION.md` con lo que **hay**, no con lo que se quería, y corre los pasos 3 a 5. Entrega
como máximo tres cambios, primero el que más decisiones crea por menos trabajo. **Listo cuando** la persona eligió uno.

## Cuándo leer más

- [references/decisiones.md](references/decisiones.md): seis moldes de decisión, la tabla de equilibrio y cómo arreglar
  una opción que gana siempre.
- [references/ganas-de-volver.md](references/ganas-de-volver.md): de la emoción a la regla, razones para otra partida,
  premios y trucos que no se usan.
- [references/prueba-gris.md](references/prueba-gris.md): qué mirar, qué preguntar, el guion de robots y qué cambiar según
  lo que pasó.
- Después: `reglas-y-niveles` construye lo decidido y `sensacion` afina cómo responde.

## Qué NO hace

- No sustituye a la persona jugando ni garantiza que guste, se comparta o se venda.
- No agrega enemigos, niveles ni efectos: dice qué decisión falta y se lo pasa a la skill que lo construye.
- No diseña cobros, cajas sorpresa ni avisos para que la gente vuelva.
