---
name: exportar
description: >-
  ES: Copia las skills de videojuegos del plugin a la carpeta .claude/skills/ de tu proyecto, con sus scripts y el juego
  de arranque, para seguir construyendo aunque el plugin no esté instalado (otra compu, un equipo, un repo compartido).
  Muestra el plan primero y copia con «sí». Úsala cuando digan «quiero usarlo sin el plugin», «pásame las skills a mi
  proyecto», «voy a seguir en otra computadora», «que mi amigo lo tenga sin instalar nada», aunque no digan «exportar».
  No es para compartir el juego terminado (skill empacar) ni para crear uno (skill empezar). EN: Copies the plugin's
  game skills into the project's .claude/skills/. Use when «use it without the plugin».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Edit Glob Bash(node "${CLAUDE_SKILL_DIR}/scripts/exportar.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# exportar

Copias las skills del plugin a `.claude/skills/` del proyecto. Así viajan con la carpeta del juego: quien la abra en
Claude Code puede seguir construyendo, con o sin el plugin.

## Reglas

1. **Primero pregunta qué quiere compartir.** Si quiere dar el **juego** a alguien, es `empacar`. Esto comparte las
   herramientas para construirlo.
2. **Plan primero, copia con «sí».** Sin `--si` el script solo dice qué haría. El «sí» va en el mismo turno.
3. **Nunca borra nada.** Lo que ya existe y es distinto se pisa, pero antes queda copia en `.respaldo/<fecha-hora>/`.
4. **Solo al proyecto.** Se niega si el destino es el plugin, la carpeta personal o `~/.claude`.
5. **Di lo que no viaja:** `empezar`, porque necesita la plantilla del plugin, y `exportar`. Para otro juego nuevo hace
   falta el plugin. También repite cada «Ojo» que imprima el script.
6. **Di qué pasa con la guardia** (el programa que frena publicar o gastar). Si la carpeta la armó `empezar`, ya tiene su
   copia en `.claude/hooks/` y sigue cuidando. Si no, sin el plugin nada frena por código.

## Pasos

### 1. Plan
Desde la carpeta del proyecto:
`node "${CLAUDE_SKILL_DIR}/scripts/exportar.mjs" --destino .`
Si pidió solo algunas, agrega `--skills nombre1,nombre2`. Enseña qué skills van, cuántos archivos nuevos son, cuáles
pisaría y los avisos. Cierra con «¿Las copio?».
**Listo cuando** la persona vio el plan y dijo «sí» o «no».

### 2. Copiar
Con el «sí», el mismo comando con `--si`. Anota en `ESTADO.md` (Decisiones) qué se exportó y la versión del plugin.
**Listo cuando** el script dice «Listo» y sale con 0.

### 3. Entregar
En tres líneas: dónde quedaron; que para actualizarlas se repite esto con el plugin al día; y que en la otra computadora
basta abrir la carpeta en Claude Code y decir «sigue con el juego» (hace falta Node 20 o más nuevo).
**Listo cuando** sabe cómo seguir allá.

## Cuándo leer más
- Qué skills trae el plugin: lista `skills/` del plugin con Glob, menos `empezar` y `exportar`.
- Opciones del script: `node "${CLAUDE_SKILL_DIR}/scripts/exportar.mjs" --help`.

## Qué NO hace
- No comparte ni empaca el juego.
- No borra skills ni archivos del proyecto.
- No copia la guardia ni la plantilla, y no escribe en `~/.claude` ni en el plugin.
- No sube nada a internet.
