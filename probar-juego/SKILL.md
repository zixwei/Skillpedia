---
name: probar-juego
description: >-
  ES: Prueba el juego de verdad: lo abre en Chrome, juega una partida que gana y otra que pierde, busca errores,
  atascos y fugas de memoria, toma fotos y las mira, mide la fluidez y revisa destellos, contraste, letra y botones.
  Al cerrar una fase dice PASA, NO PASA o NO MEDIDO con el número. Úsala cuando digan «prueba mi juego», «¿ya
  funciona?», «revisa si corre bien», «va lento», «toma fotos del juego», «¿se puede jugar en celular?», «cierra esta
  fase», aunque no digan «probar». No es para arreglar una falla (skill corregir) ni para subir el juego (skill
  empacar). EN: Plays the game in a real browser, checks wins, losses, memory, frame rate, screenshots and
  accessibility. Use when «test my game», «does it work», «it runs slow».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Agent Bash(node "${CLAUDE_SKILL_DIR}/scripts/jugar.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/medir.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/accesible.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# probar-juego

Juegas el juego antes de decir que funciona. Los scripts abren Chrome en esta computadora, sirven la carpeta solo para
ella y no suben nada.

## Reglas

1. **«Se ve bien» no es «se juega».** Una foto no prueba que se pueda ganar. Desde la fase de reglas hace falta una
   partida completa: empezar, jugar, ganar, perder y volver a empezar.
2. **Las fotos se miran.** Abre cada una con Read y compárala con `arte/FICHA.md`. Que el archivo exista no cuenta.
3. **Quien construye no aprueba.** Al cerrar movimiento (5), reglas (6), el primer nivel (7) y cierre (9), despacha al subagente `probador`
   con los criterios de la tarea y la ruta del juego. No le cuentes que ya funciona ni qué esperas que diga.
4. **Los tres resultados se dicen tal cual.** «NO MEDIDO» no es «PASA». Copia el número que salió, no lo redondees a
   favor.
5. **Nunca aflojes la prueba para que pase.** Si el guion ya no gana, primero averigua si se rompió el juego. El guion
   solo cambia cuando cambiaron las reglas a propósito, y lo dices.
6. **La diversión la decide la persona**, jugando dos minutos. Ningún script la mide.
7. **Instalar Playwright pide permiso** (es el programa que maneja Chrome por ti). Sin él, usa la prueba a mano.
8. **No prometas de más.** Pasar la revisión de destellos no hace al juego «seguro para epilepsia», y la fluidez de
   esta computadora no dice nada de un celular.

## Pasos

### 1. Prepara
Busca `juego/index.html`. Si existen, lee `ESTADO.md`, `memoria/aprendizajes.md`, los criterios de la tarea en
`tareas.json` y `arte/FICHA.md`. Sin carpeta de agente también funciona: pide la ruta del juego.

Si un script dice que falta Playwright, pregunta: «Para jugar solo necesito instalar una herramienta gratuita en esta
carpeta. ¿La instalo?». Con «sí»: `npm i -D playwright`. Con «no»: [la prueba a mano](references/prueba-a-mano.md).

**Listo cuando** sabes qué fase se cierra y hay con qué probarla.

### 2. Corre lo que toca a la fase

| Fase que se cierra | Qué se corre |
|---|---|
| 4 Escena | `jugar` con `--solo abre,consola,fotos`, y `medir` |
| 5 Movimiento | `jugar` sin guion, y `probador` |
| 6 Reglas | `jugar` con guion, `probador` y la persona juega |
| 7 Contenido | `jugar` con guion, `medir`; tras el primer nivel terminado, `probador` y la persona juega |
| 8 Capas finas | `jugar` con guion, `medir` con `--capas`, y `accesible` si la capa brilla o parpadea |
| 9 Cierre | los tres con `--exigir-todo`, y `probador` |
| 10 Entrega | los tres otra vez, sobre lo que se va a entregar |

```bash
node "${CLAUDE_SKILL_DIR}/scripts/jugar.mjs" --juego juego --guion pruebas/partida.mjs --fotos pruebas/fotos --tamano 1280x720,390x844
node "${CLAUDE_SKILL_DIR}/scripts/medir.mjs" --juego juego
node "${CLAUDE_SKILL_DIR}/scripts/accesible.mjs" --juego juego --guion pruebas/partida.mjs
```

Salida 0 = pasa, 1 = algo no pasa, 2 = no se pudo correr. Un 2 nunca es un «casi».

`medir --exigir-todo` se detiene a propósito si no hay tarjeta gráfica o si el destino es celular: ahí falta la prueba
en el aparato. Anota ese pendiente, no lo borres.

En la fase 6 todavía no hay guion: copia `assets/partida.mjs` a `pruebas/partida.mjs` y ajústalo a tus reglas con
[la guía del guion](references/guion-de-partida.md). Si `pruebas/partida.mjs` ya existe, no lo pises.

**Listo cuando** cada comando de la fila terminó y tienes su resultado a la vista.

### 3. Mira las fotos
Una por una, con Read, en compu y en celular. Contesta por escrito:
- ¿Se entiende en un segundo quién soy y a dónde voy?
- ¿Algo tapa al jugador? ¿La cámara está dentro de un árbol, un muro o el suelo?
- ¿El cielo está quemado (blanco parejo) o la escena lavada?
- ¿Hay objetos flotando, hundidos o encimados?
- ¿La luz, los colores y el estilo son los de `arte/FICHA.md`? Di cuál punto cumple y cuál no.
- ¿Las letras se leen y no se enciman?

Para juzgar movimiento pide en el guion de seis a ocho fotos separadas por una décima de segundo: una sola no enseña
un brazo que gira al revés.

**Listo cuando** cada foto tiene una frase tuya con lo que viste, no «se ve bien».

### 4. Pide la segunda mirada
En las fases 5, 6 y 9, y al terminar el primer nivel de la 7, despacha a `probador`. Dale: ruta del juego, criterios de la tarea y ruta del guion. Te regresa
pasa o no pasa con evidencia. Si contradice tus números, repite la prueba y manda lo que se pueda reproducir.

**Listo cuando** tienes su veredicto o dijiste que ese subagente no está disponible y la fase sigue sin segunda mirada.

### 5. Pon a jugar a la persona
En las compuertas (fase 6 y primer nivel terminado de la 7) dile cómo abrirlo y pídele dos minutos sin ayuda. No
expliques los controles: si no los descubre, eso ya es un resultado. Luego tres preguntas:
1. ¿En qué momento te aburriste o no supiste qué hacer?
2. ¿Qué parte repetirías ahora mismo?
3. Cuando perdiste, ¿sentiste que fue tu culpa o del juego?

Guarda sus palabras exactas; `tareas.mjs --hecha … --si-persona "…"` las pide. Cambia una sola cosa por ronda.

**Listo cuando** la persona jugó y dijo «sí», o dijo qué cambiar.

### 6. Entrega el resultado
```text
PRUEBA · fase <n> · <fecha>
Pasa: <revisión y número>
No pasa: <revisión, número y dónde>
Sin medir: <qué y por qué>
Fotos: <rutas> · lo que vi: <una línea por foto>
Segunda mirada: <veredicto o «no hubo»>
La persona dijo: «<sus palabras>» o [FALTA: que juegue dos minutos]
Sigue: <un solo paso>
```
Si algo no pasa, la fase no se cierra: pasa la falla a la skill `corregir` con el número y la foto. Pregunta «¿lo
apruebas?» y con «sí» agrega una línea a `memoria/bitacora.md`, si existe.

**Listo cuando** el bloque está completo y la persona sabe si la fase cerró.

## Cómo leer lo que sale

| Dice | Suele ser |
|---|---|
| La semilla cambió el estado | `Math.random()` o la hora dentro de `paso()` |
| Creció geometrías, texturas u objetos | falta liberar algo en `desmontar()` |
| Crecieron las escuchas | un `addEventListener` nuevo en cada partida |
| Números rotos (NaN) | una división entre cero o un dato que no existe |
| Atorado en x, z | un hueco entre choques; ve a ese punto y míralo |
| Contraste bajo | pon un fondo detrás de la letra; la sombra sola no alcanza sobre arena o nieve |
| Más de tres destellos | baja la fuerza o el área; también pasa si la cámara atraviesa follaje |
| Sin tarjeta gráfica | esa medición no vale; repite en otra computadora |

## Cuándo leer más
- [references/guion-de-partida.md](references/guion-de-partida.md): escribir la partida que gana y la que pierde.
- [references/metas.md](references/metas.md): números a buscar por destino y en qué orden bajar el costo.
- [references/prueba-a-mano.md](references/prueba-a-mano.md): sin Playwright o en un teléfono de verdad.

## Qué NO hace
- No arregla el juego: eso es `corregir`.
- No dice si es divertido, ni aprueba en lugar de la persona.
- No certifica nada médico ni legal, y no mide celulares desde la computadora.
- No revisa letras dibujadas dentro del lienzo 3D: esas las miras tú en las fotos.
- No publica, no sube fotos y no juega juegos de otras personas en internet.
