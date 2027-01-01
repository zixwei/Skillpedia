---
name: godot
description: >-
  ES: Traslada un juego hecho en la web a Godot 4, o lo construye ahí desde un proyecto base con mar, isla, barco y
  tormenta: todo por terminal, con prueba sin ventana, fotos con ventana y exportación a Mac y a web. Úsala cuando digan
  «pásalo a Godot», «hazlo en Godot», «quiero que sea de escritorio y crezca», «mi proyecto de Godot da error»,
  «expórtalo desde Godot», aunque no digan «motor». No es para subir ni empacar el juego web (skill empacar) ni para
  mejorar su aspecto sin cambiar de motor (skill escena). EN: Ports a web game to Godot 4, or builds it there from a
  tested base project, entirely from the terminal: headless checks, real-window screenshots, Mac and web export. Use
  when «port it to Godot», «build it in Godot», «my Godot project has errors», «export from Godot».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Grep Glob Write Edit Bash(node "${CLAUDE_SKILL_DIR}/scripts/revisar-godot.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/correr-godot.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# Godot

Godot es un motor de juegos gratis y abierto. Aquí se maneja desde la terminal: la persona no tiene que abrir su editor.

## Reglas
1. **Primero, dónde se va a jugar.** Escritorio o un juego que va a crecer: Godot conviene. Un enlace que se abre al
   instante, un artefacto o un juego corto: se queda en la web, con `juego/`. No pases a Godot solo «para que se vea
   mejor» si el destino es la web: ahí usa su dibujante básico (Compatibility) y pierde efectos.
2. **Nunca escribas banderas de Godot a mano.** Una mal escrita se ignora sin aviso. Usa `correr-godot.mjs`.
3. **Que salga con 0 no significa que pasó.** Godot 4.8 sale con 0 aunque un guion no compile. Juzga por el registro,
   por la línea `PRUEBA {…}` y por el archivo que debía aparecer; los scripts ya lo hacen.
4. **Dos pasadas siempre.** Lógica sin ventana (`probar`) y fotos con ventana (`fotos`). Sin ventana no hay imagen. Abre
   las fotos y míralas antes de decir que se ve bien.
5. **Nombres de Godot 4, no de Godot 3.** `CharacterBody3D`, `@export`, `await`, `instantiate()`, señales como objetos.
6. **La física se escribe:** `3d/physics_engine="Jolt Physics"` en `[physics]`. Sin esa línea queda el motor anterior.
7. **Los `uid://` no se inventan.** En las escenas escribe solo `path="res://…"`. Los archivos `.uid` que crea Godot sí
   se guardan y se mueven junto con su guion.
8. **Pide «sí» antes de bajar** Godot (66 MB en Mac con Apple Silicon) o sus plantillas de exportación (1.35 GB). No
   instales nada en el sistema ni subas el juego a ningún lado.
9. **Avisa el costo del traslado:** se reutilizan diseño, datos y números; casi todo el código se vuelve a escribir.
   No borres `juego/`: la versión web queda como referencia.

## Pasos
1. **Decide.** Lee `DISENO.md`, `tareas.json` y `memoria/aprendizajes.md` si existen. Di en dos líneas si conviene Godot
   y por qué. Si el juego web todavía no se puede ganar y perder, termina eso primero: probar reglas ahí cuesta menos.
   Listo cuando la persona eligió destino: `escritorio`, `web` o los dos.
2. **Busca Godot.** Prueba `GODOT_BIN`, la carpeta de aplicaciones o la ruta que te den. Si no está, explica de dónde
   sale, pide «sí» y sigue `references/comandos.md` para dejarlo dentro de una sola carpeta.
   Listo cuando el revisor dice con qué versión corrió. El proyecto base se probó con 4.8.
3. **Copia el proyecto base** a `juego-godot/` del proyecto y revísalo antes de cambiar nada:
   ```bash
   cp -R "${CLAUDE_SKILL_DIR}/assets/proyecto-base" juego-godot
   node "${CLAUDE_SKILL_DIR}/scripts/revisar-godot.mjs" --proyecto juego-godot --destino escritorio
   ```
   Listo cuando pasa con cero errores. Si ya había un proyecto de Godot, no lo pises: revisa ese.
4. **Traslada por partes**, en este orden: números y datos, lugar, movimiento, reglas, aspecto, sonido, pantallas. La
   tabla de `references/de-three-a-godot.md` dice qué se copia y qué se reescribe. Después de cada parte corre el
   revisor. Adapta también `pruebas/puente.gd`: la ruta que gana, la que pierde y los momentos de las fotos.
   Listo cuando cada parte pasa antes de empezar la siguiente.
5. **Prueba la lógica** (sin ventana, minutos de juego en segundos):
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/correr-godot.mjs" probar --proyecto juego-godot
   ```
   Listo cuando gana una partida, pierde otra, la misma semilla repite el resultado y reiniciar no deja restos.
6. **Mira.** Avisa que se abrirá una ventana unos segundos:
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/correr-godot.mjs" fotos --proyecto juego-godot --salida pruebas/fotos-godot
   ```
   Abre cada foto con Read, di qué falla y corrige. Si también va a la web, repite con `--aspecto-web`.
   Listo cuando las fotos cumplen `arte/FICHA.md` y la persona las vio.
7. **Que juegue la persona.** Que abra el juego y lo maneje dos minutos con teclado o mando. El movimiento cambia de
   sensación al cambiar de motor aunque los números sean iguales. Listo cuando dijo qué ajustar o dijo «sí».
8. **Exporta** a la computadora, sin subir nada:
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/correr-godot.mjs" exportar-mac --proyecto juego-godot
   node "${CLAUDE_SKILL_DIR}/scripts/correr-godot.mjs" exportar-web --proyecto juego-godot
   ```
   Cambia antes `application/bundle_identifier` y `config/name`: vienen de ejemplo. Listo cuando el juego exportado se
   abrió y se jugó, no solo cuando existe el archivo.
9. **Entrega** con este recibo y pregunta «¿lo apruebas?». Con «sí», anota una línea en `memoria/bitacora.md`.
   ```text
   Juego en Godot: juego-godot/ · versión [FALTA: versión]
   Prueba: gana [sí/no] · pierde [sí/no] · misma semilla [sí/no]
   Fotos: pruebas/fotos-godot/ · dibujante [Forward+ / Compatibility]
   Exportado: [Mac / web / nada] · abierto y jugado en: [equipo o navegador]
   No comprobado: [lista]
   ```

## Qué dibujante usar
| Destino | Dibujante | Qué cambia |
|---|---|---|
| Computadora | Forward+ | Niebla con volumen, luz rebotada, reflejos de pantalla |
| Web | Compatibility | Sin lo anterior; quedan niebla simple, oclusión básica, resplandor y calcomanías |
| Los dos | Forward+ con `rendering_method.web="gl_compatibility"` | Lo caro se enciende desde un guion, solo si existe |

## Cuándo abrir el editor
Casi nunca. Tiene sentido para acomodar objetos a ojo, animar un personaje o bajar plantillas solo de algunas
plataformas. Si la persona quiere aprenderlo, ahí sí: el proyecto se abre normal, con sus nodos y nombres en español.

## Cuándo leer más
- `references/de-three-a-godot.md`: antes de trasladar; qué se copia, qué se traduce y las trampas de cada pieza.
- `references/comandos.md`: para conseguir Godot, poner plantillas, exportar o entender una falla rara.
- `references/nombres-godot4.md`: al escribir guiones, escenas o sombreadores, o si el revisor marca un nombre.
- `assets/proyecto-base/guiones/`: el código es la verdad; `mar.gd`, `clima.gd` y `barco.gd` son los que más se adaptan.

## Qué NO hace
- No sube el juego, no lo firma con tu certificado ni lo publica en tiendas.
- No exporta a Windows, Android ni iPhone: esas rutas no se han probado aquí.
- No convierte código web a Godot de forma automática: lo reescribe por partes y lo prueba.
- No instala complementos ni conectores de Godot.
- No sirve para un artefacto de claude.ai: Godot carga su motor y su paquete en archivos aparte.
