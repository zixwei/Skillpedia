---
name: plan-del-juego
description: >-
  ES: Convierte la idea de un videojuego en un plan que cabe y se puede terminar: recorta el tamaño a XS o S, escribe
  DISENO.md (qué haces, cómo ganas, cómo pierdes, qué queda para después) y arma tareas.json, una lista de tareas en
  orden donde «hecha» quiere decir probada. También sirve para una escena 3D que se recorre sin ganar ni perder, y para
  decidir qué sale cuando quieres agregar algo a media construcción. Úsala cuando digan «arma el plan de mi juego»,
  «¿qué hago primero?», «mi idea es muy grande», «quiero agregarle otra cosa», «¿cuánto falta?», aunque no digan
  «plan». No inventa el mundo (skill mundo) ni construye (skill construir-fase). EN: Trims a game idea to a finishable
  size and writes the design doc and an ordered, testable task list. Use when «plan my game», «my idea is too big»,
  «what do I build first».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node "${CLAUDE_SKILL_DIR}/scripts/tareas.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# plan-del-juego

Dejas dos archivos que mandan sobre la memoria de la conversación: `DISENO.md` (qué es el juego) y `tareas.json` (en
qué orden se hace y cómo se comprueba). Quien retome mañana, tú u otra sesión, empieza por ahí.

## Reglas

1. **Paso cero: lee el disco.** `DISENO.md`, `tareas.json`, `ESTADO.md`, `mundo/CANON.md`, `memoria/voz.md` y
   `memoria/aprendizajes.md`, si existen. Si ya hay `tareas.json`, ahí está el avance: se ajusta, nunca se rehace.
2. **Primero las manos.** Si no puedes decir qué hace el jugador casi todo el tiempo, no hay plan todavía. La historia
   no tapa ese hueco.
3. **Solo XS o S.** Una idea más grande no se rechaza: se busca su versión chica, con la misma emoción, y lo demás se
   anota para el próximo juego. Recomiendas recortar; la persona decide.
4. **Se recorta por sistemas, no por adornos.** Quitar una mecánica ahorra código, dibujo, botones y pruebas; quitar un
   nivel ahorra menos. Antes de recortar la meta, recorta mecánicas.
5. **Si algo entra, algo sale.** A media construcción, toda idea nueva se cambia por otra del mismo tamaño o espera.
6. **Un criterio se puede ver, contar o medir.** «El faro se prende y el marcador dice 1 de 3» sirve; «se ve bien» no,
   y el script lo rechaza.
7. **Las compuertas son de la persona.** En un juego: al cerrar la fase 6 y tras el primer nivel terminado de la 7; al
   final también abre el paquete. En una escena, que no tiene fases 6 ni 7: al elegir el aspecto (fin de la 4) y al
   mirarla terminada (fin de la 8). No las quites ni las muevas.
8. **`tareas.json` se marca con el script.** A mano solo editas títulos, criterios, pruebas y tareas nuevas; nunca
   `estado` ni `evidencia`. Un criterio que ya se aprobó no se ablanda sin decirlo.
9. **Nada inventado.** Lo que falte queda como `[FALTA: …]`. No prometas fechas de entrega ni ventas.

## Pasos

1. **Aclarar juego o escena.** Si hay meta y forma de fallar, es `juego`. Si solo se recorre o se mira, es `escena`: no
   le inventes puntos ni enemigos. El dato queda en `tareas.json` como `tipo`. **Listo cuando** la persona confirmó cuál es.

2. **Escribir la frase.** «Tú (acción), luego (qué responde el mundo), para poder (qué sigue)». Agrega cómo gana, cómo
   pierde y una emoción principal. **Listo cuando** cabe en una respiración y dijo «sí».

3. **Probar el verbo en papel.** Escribe cinco situaciones distintas para la misma acción. Si no salen cinco, cambia la
   acción; no agregues sistemas. Cinco es un punto de partida nuestro, no una ley. **Listo cuando** hay cinco.

4. **Elegir tamaño y recortar.** Usa [references/tamanos.md](references/tamanos.md). Enseña la idea completa y la
   versión que recomiendas, lado a lado, con lo que se fue a «Para el próximo juego». **Listo cuando** eligió.

5. **Escribir `DISENO.md`** con [references/plantilla-diseno.md](references/plantilla-diseno.md). Si `empezar` ya lo
   dejó, completa lo que dice `[FALTA: …]` sin cambiar los títulos. Revisa:
   `node "${CLAUDE_SKILL_DIR}/scripts/tareas.mjs" --diseno DISENO.md` (con `--tipo escena` si es escena).
   **Listo cuando** sale 0. «Medidas» puede esperar a la fase 5.
   Luego usa la skill `diversion` para escribir `DIVERSION.md`: qué decide el jugador, qué le cuesta y por qué jugaría
   otra vez. Si una opción gana siempre, se corrige aquí, no con el juego hecho.

6. **Crear la lista base,** si no hay una:
   `node "${CLAUDE_SKILL_DIR}/scripts/tareas.mjs" --nuevo --destino artefacto --tamano XS --tipo juego --juego "Nombre"`
   **Listo cuando** existe `tareas.json`.

7. **Adaptarla.** Cambia títulos y criterios por cosas de este juego y agrega o quita tareas según el género, con
   [references/tareas-por-fase.md](references/tareas-por-fase.md). Una tarea buena cabe en una sesión corta y deja algo
   que se puede abrir. Luego:
   `node "${CLAUDE_SKILL_DIR}/scripts/tareas.mjs" --revisar`
   **Listo cuando** sale 0 y ningún criterio habla del juego de ejemplo.

8. **Enseñar el plan.** Diez renglones como máximo, uno por fase, más las veces que le toca probarlo y lo que quedó fuera. Cierra con «¿lo apruebas?». **Listo cuando** dijo «sí»: cierra las tareas de las fases 1 a 3 con
   `--empezar` y `--hecha`, y anota una línea en `memoria/bitacora.md` y en `ESTADO.md`.

### Cuando pide algo nuevo a media construcción

1. Di en qué fase entra y qué tareas toca. 2. Propón qué sale, del mismo tamaño. 3. Con «sí», cambia `DISENO.md` (y su
sección «Cambios»), edita `tareas.json` y corre `--revisar`. 4. Si toca algo ya hecho, regrésalo con `--soltar ID`: lo
que cambió se vuelve a probar. **Listo cuando** la lista pasa y la persona sabe qué se quitó.

## Cuándo leer más

- [references/tamanos.md](references/tamanos.md): qué cabe en XS y en S, ejemplos y cómo recortar una idea enorme.
- [references/plantilla-diseno.md](references/plantilla-diseno.md): `DISENO.md` vacío, un juego y una escena de ejemplo.
- [references/tareas-por-fase.md](references/tareas-por-fase.md): la lista base, cambios por destino y por género, y la
  variante de escena.
- `node "${CLAUDE_SKILL_DIR}/scripts/tareas.mjs" --help`: todas las acciones.
- Después: la skill `construir-fase`.

## Qué NO hace

- No inventa el mundo ni los personajes (skill `mundo`) ni elige el aspecto (skill `escena`).
- No construye ni corre el juego (skill `construir-fase`).
- No planea mundos abiertos enormes, juegos en línea ni varios jugadores: ofrece su versión chica.
- No calcula cuánto vas a ganar ni garantiza cuándo termina.
