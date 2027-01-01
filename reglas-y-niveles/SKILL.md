---
name: reglas-y-niveles
description: >-
  ES: Le pone juego a tu mundo 3D: cómo se gana, cómo se pierde, qué se guarda, rivales que ven, avisan y atacan,
  oleadas, llaves y puertas, y varios niveles escritos como datos fáciles de cambiar. Un script recorre cada nivel y
  comprueba que la meta se alcanza, que la llave está antes que su puerta y que ningún salto es imposible. Úsala cuando
  digan «ponle enemigos», «hazme más niveles», «¿cómo se gana?», «está muy difícil», «no entienden qué hacer», «que se
  guarde el avance», «ponle vidas», aunque no digan «reglas». No es para la historia ni los diálogos
  (historia-y-misiones) ni para el tacto del salto o la cámara (sensacion). EN: Adds winning, losing, saving, enemies,
  waves and data-driven levels, and checks every level can be finished. Use when «add enemies», «make more levels»,
  «it's too hard», «players don't know what to do», «save progress».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node "${CLAUDE_SKILL_DIR}/scripts/revisar-niveles.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# reglas-y-niveles

Un nivel es una pregunta que el jugador contesta con lo que ya sabe hacer. Aquí se escriben las reglas, los rivales y
los niveles, y se comprueba con un script que todo se puede terminar.

## Reglas

1. **Lee antes:** `DISENO.md`, `DIVERSION.md` (cada nivel usa al menos una de sus decisiones), `tareas.json`, `juego/parametros.js`, `memoria/voz.md` y `memoria/aprendizajes.md`, si
   existen. Si no hay proyecto, ayuda igual y ofrece `empezar` una vez.
2. **Ganar y perder primero.** Un nivel con cubos grises que se gana y se pierde vale más que tres bonitos que no
   terminan. Si es una escena, no le inventes puntos ni enemigos.
3. **Una idea nueva por nivel.** Se enseña donde fallar no cuesta, se practica, y luego se mezcla con lo anterior.
4. **Los niveles son datos** en `juego/niveles.js`. Las reglas viven en un solo lugar; nadie copia código por nivel.
5. **Nada se da por bueno sin el revisor** y sin haberlo jugado. El script dice si se puede; no dice si divierte.
6. **El rival avisa antes de pegar.** Sin aviso visible no hay golpe. Al empezar, ninguno está a menos de 8 metros.
7. **La dificultad se nombra.** «Más vida» y «más tiempo», no «fácil para principiantes». Cambia una palanca a la vez.
8. **Todo en el paso fijo.** Reglas en `paso(h)`, dibujo en `cuadro(dt, alfa)`, azar siempre con semilla.
9. **Pegar o disparar es `usar`.** El mando solo conoce `saltar`, `usar`, `correr` y `pausa`; no inventes otra acción.
10. **Más de cinco personajes: `compactar`.** Está en `motor/personaje.js`, y `desde-datos.js` ya lo usa.

## Pasos

1. **Cerrar el ciclo.** Escribe en `DISENO.md` cómo gana, cómo pierde y qué pasa después de cada cosa. **Listo cuando**
   cada respuesta cabe en un renglón y las tres dicen algo que se ve en pantalla.

2. **Elegir camino.** Un solo nivel: se queda `juego/nivel.js` y se le agregan las reglas. Dos o más: copia a `juego/`

   | Archivo | De dónde |
   |---|---|
   | `juego.js` (reemplaza al que hay) | `assets/juego-por-niveles.js` |
   | `desde-datos.js` y `niveles.js` | `assets/desde-datos.js` y `assets/niveles-ejemplo.js` |
   | `impacto.js` | `${CLAUDE_PLUGIN_ROOT}/skills/sensacion/assets/impacto.js` |
   | `efectos.js` | `${CLAUDE_PLUGIN_ROOT}/skills/sonido/assets/efectos.js` |

   Antes de reemplazar `juego.js`, avisa y guarda lo que la persona ya cambió ahí. **Listo cuando** abre y se juega el
   ejemplo completo.

3. **Escribir los niveles.** Borra los del ejemplo y escribe los suyos con
   [references/esquema-de-niveles.md](references/esquema-de-niveles.md). Empieza por una lista: nivel, idea nueva,
   dónde se practica, dónde se complica. **Listo cuando** la persona aprobó esa lista.

4. **Revisarlos.**
   `node "${CLAUDE_SKILL_DIR}/scripts/revisar-niveles.mjs" --niveles juego/niveles.js`
   Corrige lo que marque, no el límite. **Listo cuando** sale 0.

5. **Poner rivales y oleadas** con [references/rivales-y-oleadas.md](references/rivales-y-oleadas.md). **Listo cuando**
   se ve su aviso antes del golpe y quedarse quieto hace perder.

6. **Pantallas y guardado** con [references/pantallas-y-guardado.md](references/pantallas-y-guardado.md). **Listo
   cuando** cierras, abres y sigue donde iba, y «Otra vez» funciona diez veces.

7. **Guiar sin texto** con [references/ensenar-y-guiar.md](references/ensenar-y-guiar.md). **Listo cuando** alguien que
   no lo conoce llega a la meta del primer nivel sin que le hables.

8. **Ajustar dificultad** con [references/dificultad.md](references/dificultad.md). **Listo cuando** está anotado qué
   palanca se movió y por qué.

9. **Entregar** con este recibo y «¿lo apruebas?».

   ```text
   Niveles: 3 de 3 se pueden terminar (revisar-niveles, salida 0)
   Ideas en orden: saltar → llaves → rival-guardia
   Se pierde por: vida o tiempo · Se guarda: hasta qué nivel llegó
   Falta: verlo jugar a alguien de fuera
   ```

   Con «sí», una línea en `memoria/bitacora.md`. **Listo cuando** respondió.

## Cuándo leer más

- [references/esquema-de-niveles.md](references/esquema-de-niveles.md): cada campo de `NIVELES` y qué revisa el script.
- [references/rivales-y-oleadas.md](references/rivales-y-oleadas.md): los cinco estados, tipos, oleadas y caminos.
- [references/pantallas-y-guardado.md](references/pantallas-y-guardado.md): qué va en cada pantalla y qué se guarda.
- [references/ensenar-y-guiar.md](references/ensenar-y-guiar.md): aprender jugando, y guiar con luz y forma.
- [references/dificultad.md](references/dificultad.md): palancas con nombre, opciones y cómo probar con gente.
- Un jefe con etapas, monedas o una puerta sueltos: recetas de la skill `construir-fase`.

## Qué NO hace

- No escribe historia, diálogos ni misiones (skill `historia-y-misiones`).
- No afina salto ni cámara (skill `sensacion`), aunque cambiarlos obliga a volver a correr el revisor.
- No hace partidas en línea, tablas mundiales ni pagos: piden un servidor y quedan fuera.
- No promete que sea divertido: eso lo dice alguien jugando.
