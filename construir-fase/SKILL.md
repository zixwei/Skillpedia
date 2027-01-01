---
name: construir-fase
description: >-
  ES: Construye tu videojuego 3D tarea por tarea, sin que sepas programar: lee dónde quedó, comprueba que lo anterior
  sigue vivo, hace la siguiente tarea, la prueba jugando, te dice qué abrir y qué mirar, espera tu «sí» y guarda un
  punto al que se puede volver. Con «termínalo tú» sigue sola y solo se detiene donde te toca jugar. También crea la
  carpeta del juego y lo abre en tu computadora. Úsala cuando digan «sigue con el juego», «haz la siguiente fase»,
  «continúa donde quedamos», «termínalo tú», «abre mi juego», «empieza a construir», aunque no digan «fase» ni
  «tarea». No planea desde cero (skill plan-del-juego) ni repara una falla que ya reportaste (skill corregir). EN:
  Builds the 3D game one tested task at a time, shows it and waits for a yes. Use when «continue the game», «build the
  next phase», «finish it yourself».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Skill Agent Bash(node "${CLAUDE_SKILL_DIR}/scripts/nuevo-juego.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/servir.mjs" *) Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/plan-del-juego/scripts/tareas.mjs" *) Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/probar-juego/scripts/jugar.mjs" *) Bash(git status *) Bash(git log *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# construir-fase

El ciclo es siempre el mismo: **leer el disco → probar lo de antes → una tarea → construir → probar → enseñar → «sí» →
guardar punto.** Si la conversación se resumió o es otro día, vuelve a empezar por el paso 1; no confíes en tu memoria.

## Reglas

1. **El estado vive en archivos.** `tareas.json` dice qué sigue; `ESTADO.md`, qué pasó; `DISENO.md`, qué es el juego.
   Si se contradicen con lo que recuerdas, mandan ellos.
2. **Una tarea a la vez, completa.** Nada de adelantar la siguiente «ya que estoy aquí».
3. **«Hecha» la dice la prueba.** Solo `tareas.mjs --hecha` cambia el estado. Que cargue o que se vea no basta, y nunca
   se ablanda un criterio ni una prueba para que pase.
4. **Compuerta = la persona prueba.** Dos minutos con sus manos; en una escena, elige el aspecto (fase 4) y la mira
   terminada (fase 8). No contestes por ella ni inventes su frase.
5. **«Termínalo tú» no incluye publicar, gastar, instalar ni borrar.** Eso siempre espera un «sí» en el momento.
6. **Las palabras se construyen.** La fase 4 no cierra sin «Palabras por superficie» en `arte/FICHA.md`, y la 8 no
   cierra hasta que cada una esté en el juego. Que funcione no basta: compárala con la foto.
7. **Gris antes que bonito.** Sin `DIVERSION.md` no empieza la fase 4, y si la prueba gris dice «cambia» no empieza la 7:
   se arreglan las reglas (skill `diversion`).
8. **Las reglas del motor:** `altura(x, z)` es la única verdad del suelo; reglas y movimiento solo en `paso(h)`;
   dibujo solo en `cuadro(dt, alfa)`; azar con `random(semilla)`; todo material pasa por `mundo.material()`; cada
   efecto es una capa con interruptor; lo que crea una partida se libera en `desmontar()`.
9. **Lee el módulo antes de usarlo.** El código de `juego/motor/` es la verdad. No inventes funciones ni nombres.
10. **No toques `juego/motor/` si puedes evitarlo.** Lo del juego va en `nivel.js`, `parametros.js` y archivos nuevos.
   Cuando un archivo pase de unas 400 líneas, sepáralo (criterio nuestro, para poder revisarlo entero).
11. **Nunca se empieza de cero** porque el código no guste. Primero di qué se perdería y espera el «sí».

En los comandos, `TAREAS` es `node "${CLAUDE_PLUGIN_ROOT}/skills/plan-del-juego/scripts/tareas.mjs"`.

## Pasos

1. **Leer dónde quedó.** Lee `ESTADO.md`, `DISENO.md`, `DIVERSION.md`, `arte/FICHA.md` y `memoria/aprendizajes.md`. Corre
   `TAREAS --estado` y, si hay git, `git status --short` y `git log --oneline -5`. Cuéntale en tres líneas: qué hay,
   qué sigue y qué va a ver al final. Con `"tipo": "escena"` no hay fases 6 ni 7: de
   la 5 se pasa a la 8. Si no hay `tareas.json`, usa la skill `plan-del-juego`. **Listo cuando** sabes
   qué tarea toca.

2. **Asegurar que hay juego y sigue vivo.** Si no existe `juego/`:
   `node "${CLAUDE_SKILL_DIR}/scripts/nuevo-juego.mjs" --destino juego --nombre "Nombre del juego"`
   Si ya existe: `TAREAS --repasar`. Si algo dejó de pasar, eso se arregla primero (skill `corregir`).
   **Listo cuando** lo anterior pasa.

3. **Tomar la tarea.** `TAREAS --siguiente` y luego `TAREAS --empezar ID`. Si dice «quedó a medias», la sesión anterior
   se cortó: mira qué archivos cambiaron, decide si sirve lo escrito y termínala. Para dejarla, `--soltar ID`.
   **Listo cuando** puedes decir qué debe pasar en la pantalla.

4. **Construir lo mínimo que cumple el criterio.** Lee solo los módulos que tocas. Usa la skill del tema (tabla de
   abajo) y, si te sirve, una receta ya probada. Los números que se sienten van en `parametros.js`. Si cambia la forma
   de ganar o de perder, cambia `pruebas/partida.mjs` en el mismo turno. **Listo cuando** está escrito y nada más.

5. **Probar jugando.** Corre la prueba de la tarea y mira las fotos con Read; en movimiento, varias seguidas, porque
   una sola no enseña un brazo que gira al revés. Un cambio por intento. Si a la tercera no sale, detente y dile qué
   intentaste y qué opciones hay. **Listo cuando** la prueba sale 0 y en las fotos se ve lo que dice el criterio.

6. **Enseñar.** Abre el juego, en segundo plano:
   `node "${CLAUDE_SKILL_DIR}/scripts/servir.mjs" --juego juego`
   Dale la dirección y dile **qué hacer y qué mirar**: «Camina hacia la roca grande y salta: ¿se nota cuando caes?».
   Una o dos preguntas concretas, nunca «¿te gusta?». **Listo cuando** contestó.

7. **Cerrar.** `TAREAS --hecha ID --evidencia "qué se vio y dónde está la foto"`; en compuertas agrega
   `--si-persona "sus palabras"`. Actualiza `ESTADO.md` y una línea en `memoria/bitacora.md`. Si no le gustó, no se
   cierra: se cambia una cosa y se vuelve al paso 5. **Listo cuando** el script dice «hecha».

8. **Guardar punto.** Solo si el proyecto ya es un repo de git (un historial de versiones en su computadora) o aceptó
   crearlo. La primera vez pregunta: «¿Quieres que guarde versiones aquí para poder regresar?». Agrega por nombre los
   archivos de la tarea, nunca `.env`; mensaje: `F5-02 cámara que no se mete al suelo`. Sin git, copia `juego/` a
   `trabajo/<fecha>-<ID>/`. Nunca subas nada. **Listo cuando** hay a dónde volver.

9. **Al cerrar una fase,** di qué se logró, qué sigue y pregunta si continúan. Al cerrar la 5, la 6, el primer nivel de
   la 7 y la 9 (en una escena, la 5, la 8 y la 9), pide al subagente `probador` que lo juegue con el criterio. Sugiere
   una sesión nueva: retoma desde los archivos. **Listo cuando** `ESTADO.md` alcanza para que otra sesión siga.

### Modo «termínalo tú»

- Repite los pasos 3 a 8 sin esperar «sí» entre tareas. En cada fase deja dos líneas y una foto.
- **Se detiene en las compuertas:** abre el juego, pide que lo pruebe y espera.
- Solo si dice expresamente que también te saltes las compuertas, sigue, y lo anotas tal cual:
  `--evidencia "partida automática completa; nadie la jugó todavía" --si-persona "sáltate también mis pruebas"`.
  Al final le recuerdas cuáles quedaron sin jugar.
- También se detiene si una prueba falla tres veces, si hay que instalar o descargar algo, o si algo contradice
  `DISENO.md`.

## Cuándo leer más

| La tarea es de… | Usa la skill |
|---|---|
| lugar, luz, capas, aspecto | `escena`, `palabras-exactas` |
| moverse, cámara, golpes | `sensacion` |
| ganar, perder, rivales, niveles, guardar | `reglas-y-niveles` |
| qué se decide, prueba gris, «está aburrido» | `diversion` |
| pistas, diálogos, misiones | `historia-y-misiones` |
| personajes, objetos, texturas | `modelos-y-texturas` |
| efectos, ambiente, música | `sonido` |
| fotos, medir, accesibilidad | `probar-juego` |
| la entrega | `empacar`, `godot` |

- [references/motor.md](references/motor.md): qué hace cada módulo, con su ejemplo mínimo.
- [references/recetas-de-codigo.md](references/recetas-de-codigo.md): barco con clima, disparos, monedas, puerta con
  llave, jefe y primera persona.
- `--help` en `nuevo-juego.mjs` y `servir.mjs`.
- Sin Playwright (el programa que juega solo), la prueba sale 2. Pide permiso para instalarlo o recorran el juego juntos
  y cierra con `--a-mano "lo que vio"`.

## Qué NO hace

- No publica, no sube, no compra ni instala sin un «sí» en ese momento.
- No decide si es divertido: eso lo dice quien juega.
- No hace juegos en línea ni de varios jugadores.
- No copia nombres, personajes, mapas, modelos ni código de juegos ajenos.
