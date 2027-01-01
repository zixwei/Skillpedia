---
name: corregir
description: >-
  ES: Encuentra y arregla fallas de tu videojuego 3D: repite la falla con una partida automática, propone una sola
  causa, cambia una sola cosa y compara antes y después para no tapar el síntoma. Traduce lo que tú dices a lo que se
  toca: pantalla negra, personaje que atraviesa paredes o se atora, superficies que parpadean, juego que se traba,
  celular lento, sonido que no suena. Úsala cuando digan «se atora en la pared», «se ve todo negro», «se siente raro»,
  «se traba», «no suena», «antes funcionaba», «el enemigo no hace nada», aunque no digan «error». No agrega cosas
  nuevas (skill plan-del-juego) ni afina el gusto del movimiento cuando nada está roto (skill sensacion). EN:
  Reproduces a game bug, tests one cause, makes one change and compares before and after. Use when «it gets stuck»,
  «black screen», «it feels off», «it lags».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/plan-del-juego/scripts/tareas.mjs" *) Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/probar-juego/scripts/jugar.mjs" *) Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/probar-juego/scripts/medir.mjs" *) Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/construir-fase/scripts/servir.mjs" *) Bash(git status *) Bash(git diff *) Bash(git log *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# corregir

Una falla que no puedes repetir no se puede dar por arreglada. Primero la haces pasar a propósito; después la quitas.

## Reglas

1. **Paso cero: lee el disco.** `ESTADO.md`, `tareas.json`, los últimos cambios (`git diff`, si hay git) y
   `memoria/aprendizajes.md`: puede ser una falla que ya se arregló una vez.
2. **Reproduce antes de editar.** Con el puente `__juego`: misma semilla, mismos controles, mismo resultado.
3. **Una causa, un cambio.** Escribe «creo que es X; si es cierto, al hacer Y debe pasar Z». Si Z no pasa, deshaz el
   cambio antes de probar otra cosa.
4. **No tapes el síntoma.** Prohibido: atrapar el error y callarlo, bajar el criterio, saltarse la prueba, teletransportar
   al jugador cuando se atora o esconder el objeto que parpadea.
5. **Varias quejas, una lista.** Se ordenan: lo que impide jugar, lo que confunde, lo que se ve feo. Va una por una.
6. **El código manda sobre la foto.** Una captura bonita no prueba que la puerta abre: eso lo dice `estado()`.
7. **No rehagas el archivo.** El arreglo más chico que quita la causa. Reescribir pierde lo que sí servía.
8. **Si el error lo metiste tú, dilo.** Y si no lo encontraste, también.

## Pasos

1. **Traducir la queja.** Usa la tabla. Si no alcanza, haz **una** pregunta: «¿pasa al mover o al chocar?», «¿siempre o a
   veces?», «¿en qué aparato?». **Listo cuando** la escribiste como «al hacer A pasa B y debía pasar C».

   | Dice | Pregunta | Dónde se busca |
   |---|---|---|
   | «se siente raro», «pesado» | ¿raro al manejarlo o al recibir respuesta? | manejo: `arranque`, `frenado`, `alturaSalto`, cámara. Respuesta: sonido, polvo, sacudida |
   | «se traba» | ¿la imagen va a saltos o el personaje se queda pegado? | saltos: `medir.mjs`. Pegado: muros, pendiente, rival sin ruta |
   | «se ve negro» | ¿todo o una parte? ¿desde el inicio? | todo: consola. Parte: luz, material o normales al revés |
   | «se ve feo» | ¿qué es lo primero que quitarías? | no es falla: skill `escena` |
   | «no hace nada» | ¿el botón, el rival o la puerta? | pantalla activa, evento leído tarde, distancia |
   | «antes servía» | ¿qué fue lo último que cambiamos? | el último punto guardado |
   | «está muy difícil» | ¿perdiste por tu culpa? | si no lo vio venir, es falla de aviso; si sí, es ajuste |

2. **Hacerla pasar.** Guarda en `pruebas/falla.mjs` una partida corta que la provoque, o repítela con el puente:

   ```js
   __juego.detener(); __juego.reiniciar(4);
   __juego.entrada({ x: 1 }); __juego.avanzar(3); // empuja la pared
   ```

   `node "${CLAUDE_PLUGIN_ROOT}/skills/probar-juego/scripts/jugar.mjs" --juego juego --guion pruebas/falla.mjs --solo consola,gana,pierde`
   **Listo cuando** sale igual dos veces. Si no puedes, dilo y pide el aparato, el navegador y qué hacía.

3. **Guardar el «antes».** El `estado()`, el número o la foto desde el mismo punto y la misma semilla. **Listo cuando**
   hay algo contra qué comparar.

4. **Escoger la causa.** Busca el síntoma en [references/sintomas.md](references/sintomas.md) y haz primero la
   comprobación, que casi nunca pide editar. Para lo visual, apaga capas una por una con las teclas 0 a 9. Si antes
   servía, compara con el último punto guardado. **Listo cuando** la comprobación señaló una causa.

5. **Cambiar una cosa** y repetir exactamente la misma partida. **Listo cuando** la falla ya no pasa y puedes explicar
   por qué pasaba.

6. **Revisar que no rompiste otra cosa.** Corre la partida completa y
   `node "${CLAUDE_PLUGIN_ROOT}/skills/plan-del-juego/scripts/tareas.mjs" --repasar`.
   Si una tarea ya hecha dejó de cumplir su criterio, regrésala con `--soltar ID`. **Listo cuando** todo pasa.

7. **Enseñar.** «Pasaba esto, era por esto, cambié esto», con el antes y el después, y dile dónde pararse para probarlo.
   Cierra con «¿ya quedó?». Con su «sí», guarda el punto como en `construir-fase` y, si la causa puede volver, una línea
   en `memoria/aprendizajes.md`. **Listo cuando** la persona la buscó y ya no la encontró.

**Si a la tercera causa no sale, detente.** Cuenta qué descartaste y ofrece: volver al último punto bueno, quitar esa
parte del juego o seguir buscando.

## Cuándo leer más

- [references/sintomas.md](references/sintomas.md): síntoma, causa probable, cómo comprobarla y arreglo.
- [../construir-fase/references/motor.md](../construir-fase/references/motor.md): qué hace cada módulo y sus trampas.
- Skill `probar-juego`: partida completa, medición y accesibilidad.
- Skill `sensacion`: cuando nada está roto y se quiere otro tacto.

## Qué NO hace

- No agrega mecánicas ni niveles «de paso».
- No mide el gusto: si algo se siente mal sin estar roto, la persona decide jugando.
- No comprueba aparatos que no están aquí: un celular real se prueba en ese celular.
- No borra ni reinicia el proyecto sin un «sí».
