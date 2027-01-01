---
name: historia-y-misiones
description: >-
  ES: Escribe las misiones, pistas, diálogos y finales de tu juego como datos en juego/historia.js, a partir del canon
  del mundo, y prueba por código que se puede terminar: juega todas las combinaciones y avisa si hay una llave que
  nadie da, una misión imposible, un callejón sin salida o un misterio con menos de tres pistas. Úsala cuando digan
  «escribe las misiones», «ponle un misterio», «qué dicen los personajes», «quiero dos finales», «la misión no se
  puede terminar», aunque no digan «historia». No es para inventar el lugar, sus reglas o sus nombres (skill mundo) ni
  para enemigos, oleadas o puntos (skill reglas-y-niveles). EN: Writes quests, clues, dialogue and endings as data and
  proves the game can be finished. Use when «write the quests», «add a mystery», «write the dialogue», «two endings».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node "${CLAUDE_SKILL_DIR}/scripts/revisar-historia.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# historia-y-misiones

Escribes lo que pasa y lo que se dice en el juego como una lista de datos. El juego avisa qué ocurrió («limpió la
losa») y un módulo pequeño contesta qué misión toca, qué dice cada quien y si ya hay final.

## Reglas

1. **El canon manda.** Lee `mundo/CANON.md` antes de escribir. Nada lo contradice y ningún nombre nuevo entra sin
   pasar primero por ahí (skill `mundo`).
2. **Solo datos.** `juego/historia.js` no lleva funciones, cálculos ni importaciones. Las reglas viven en `nivel.js`.
3. **Primero el lugar, luego el objeto, al final la frase.** Si algo se entiende viéndolo, no se escribe.
4. **Tres pistas por conclusión indispensable,** de tres momentos distintos, y con dos basta para entender.
5. **Nadie se queda mudo ni atorado.** Cada personaje tiene frases sin condiciones, y desde cualquier punto se puede
   llegar a un final que se gana.
6. **Frases cortas.** Una idea por frase, 110 caracteres como tope. Objetivos que empiezan con verbo.
7. **El momento importante lo hace quien juega,** con el control en la mano, no una escena que se mira.
8. **No digas que se puede terminar sin haber corrido el script.** Que pase prueba la lógica, no que sea divertido.

## Pasos

1. **Leer.** `mundo/CANON.md`, `DISENO.md`, `memoria/voz.md`, `memoria/aprendizajes.md` y `juego/historia.js` si
   existen. Sin canon, ofrece la skill `mundo`; si la persona prefiere seguir, trabaja con tres renglones de mundo y
   dilo. **Listo cuando** sabes la ley del mundo, qué quieren los grupos y qué hace el jugador casi todo el tiempo.

2. **La verdad escondida.** Una frase: qué cree la gente al principio y qué pasa en realidad. Debe salir de la ley del
   mundo y cambiar lo que se hace al final. **Listo cuando** la persona la aprueba o dice «invéntala tú».

3. **La forma.** Pregunta: «¿prefieres un camino claro, decisiones que el juego recuerde, o recorrerlo en tu propio orden?».
   Con [references/misiones.md](references/misiones.md) eliges entre camino con desvíos, ramas que vuelven a unirse o
   un centro del que salen caminos. Para el primer juego: de tres a cinco misiones. **Listo cuando** tienes la lista en orden.

4. **Las pistas.** Una que se ve, una que se oye y una que se encuentra, con
   [references/misterio-y-lugar.md](references/misterio-y-lugar.md). **Listo cuando** cada una se entiende sin leer las
   otras dos.

5. **Diálogos y finales.** Con [references/dialogos-y-finales.md](references/dialogos-y-finales.md): tres frases de
   respaldo por personaje, frases que notan lo que hiciste y un final donde el lugar queda distinto.
   **Listo cuando** cada personaje dice algo distinto al principio y al final.

6. **Escribir los datos.** `juego/historia.js` con el formato de [references/esquema.md](references/esquema.md).
   **Listo cuando** el archivo solo exporta `HISTORIA`.

7. **Revisar.** Corre
   `node "${CLAUDE_SKILL_DIR}/scripts/revisar-historia.mjs" --historia juego/historia.js`. Corrige cada falla en los
   datos, no en el script. Lee la ruta más corta que imprime: si se salta el corazón de la historia, falta un
   requisito. **Listo cuando** sale con 0 y la ruta tiene sentido.

8. **Conectar.** Copia `assets/historia-motor.js` a `juego/motor/historia.js`. En `crearNivel` crea la historia, llama
   `historia.evento('…')` cuando pase algo y aplica lo que devuelva; el ejemplo está en el esquema. Usa la ruta del
   paso 7 para el guion de `pruebas/partida.mjs`. **Listo cuando** la skill `probar-juego` llega al final jugando.

9. **Enseñarlo.** En el chat: la verdad escondida, las misiones en orden, dónde está cada pista y los finales. Pregunta
   «¿lo apruebas?». Con «sí», una línea en `memoria/bitacora.md`. **Listo cuando** la persona dijo «sí».

## Cuándo leer más

- [references/esquema.md](references/esquema.md): todos los campos de `HISTORIA`, el módulo y cómo conectarlo.
- [references/misiones.md](references/misiones.md): formas de historia, objetivos y candados sin callejones.
- [references/misterio-y-lugar.md](references/misterio-y-lugar.md): pistas y contar sin párrafos.
- [references/dialogos-y-finales.md](references/dialogos-y-finales.md): variantes, tono y cierres.
- `assets/historia-ejemplo.js`: una historia completa con misterio, decisión y dos finales. Copia la forma, no el tema.

## Qué NO hace

- No inventa el mundo ni cambia el canon (skill `mundo`).
- No programa enemigos, puntos ni tiempo (skill `reglas-y-niveles`).
- No sirve para novelas interactivas con cientos de líneas: ahí conviene una herramienta de diálogos.
- No asegura que la historia guste; eso lo dice quien la juega.
