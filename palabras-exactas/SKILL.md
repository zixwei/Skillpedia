---
name: palabras-exactas
description: >-
  ES: Convierte lo que quieres ver, sentir u oír en tu juego en la palabra técnica que lo construye: término, superficie
  exacta, qué debes ver, cuánto cuesta y su versión barata. Arma una lista de 8 a 12 palabras por escena, revisa que
  quepa en tu equipo y que nada choque, y la deja en orden de construcción. Úsala cuando digan «que se vea épico», «se
  ve plano», «¿cómo le pido agua profunda?», «que dé miedo», «el salto se siente pesado», «¿cómo se llama ese
  efecto?», «mejora mi prompt del juego», aunque no digan «palabras». No es para construir la escena (skill escena) ni
  para ajustar números jugando (skill sensacion). EN: Turns vague looks and feelings into exact 3D and game terms, with
  surface, cost and fallback. Use when «make it look epic», «what is that effect called», «my water looks flat».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Edit Glob Grep Bash(node "${CLAUDE_SKILL_DIR}/scripts/buscar-palabras.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/revisar-pila.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# palabras-exactas

«Realista» no se puede construir; «reflejo del cielo en el charco, se rompe con cada gota» sí. Traduces lo que la
persona siente a palabras que tienen un lugar, una prueba y un costo.

## Reglas

1. **Nunca aceptes «realista», «épico» o «bonito» tal cual.** Aterrízalo con una pregunta concreta («¿lo épico es el
   tamaño del lugar o la luz?») o propón tú dos lecturas. No la regañes por decirlo: es el punto de partida.
2. **Siempre las tres partes: término + superficie exacta + qué debes ver.** Si falta una, no entra a la lista.
3. **De 8 a 12 palabras por escena.** Si pide más, lo que sobra queda apuntado para la siguiente fase.
4. **Primero la versión plana.** Formas y colores sin efectos. Si ahí no se entiende el lugar, se arregla eso antes.
5. **El destino va antes que la lista.** Artefacto, web, escritorio, celular o Godot. Si no lo dijo ni está en
   `DISENO.md` o `tareas.json`, pregúntalo; si no sabe, supón `artefacto` y dilo.
6. **Los scripts mandan sobre tu memoria.** Término, costo y versión salen de `buscar-palabras.mjs`; ningún nombre de
   función se inventa. Si algo no está, dilo y descríbelo como `[FALTA: palabra para …]`.
7. **Ninguna lista se entrega sin pasar `revisar-pila.mjs`.** Los puntos son criterio propio, un punto de partida: no
   prometas cuadros por segundo.
8. **Explica cada término en media línea** la primera vez. La persona no tiene por qué saber inglés técnico.
9. **Sin nombres ajenos.** Si dice «como tal juego», pregunta qué parte (color, cámara, ritmo, sonido) y descríbela. No
   copies personajes, nombres ni música.

## Pasos

1. **Leer lo que hay.** `memoria/voz.md`, `memoria/aprendizajes.md`, `DISENO.md` y `arte/FICHA.md` si existen. Sin
   proyecto funciona igual; ofrece `empezar` en una línea.
   **Listo cuando** sabes el destino y qué se decidió ya, o lo dejaste dicho como supuesto.

2. **Aterrizar el deseo.** Una sola pregunta, la de la familia que toca en
   [references/familias.md](references/familias.md). Si ya dio una escena completa, no preguntes: sigue.
   **Listo cuando** puedes decir en una frase dónde estás, qué se mueve y qué se siente.

3. **Buscar.** Una búsqueda por deseo, con sus palabras:
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/buscar-palabras.mjs" "agua que se vea profunda" --destino artefacto
   ```
   Con `--familia luz` acotas y con `--id a,b` ves fichas que ya conoces. Si dice «No sirve en…», cuenta la razón y
   ofrece la barata. Si el lugar se parece a uno de `assets/recetas.json` (carrera, barco, vuelo, ciudad mojada, bosque
   de miedo, espacio, plataformas, buceo, nieve, mazmorra, oleadas, estrategia, isla con tormenta o escena para mirar),
   parte de esa receta y cambia al menos dos palabras para que sea suya.
   **Listo cuando** cada deseo tiene una o dos palabras candidatas.

4. **Elegir de 8 a 12.** Reparte: mundo, material, luz, atmósfera, simulación, cámara y sensación o sonido. Si dos
   hacen lo mismo, se queda la barata. A cada una ponle su superficie: no «niebla», sino «niebla baja sobre el pantano,
   tapa las rodillas».
   **Listo cuando** cada palabra tiene superficie y prueba visible (o audible).

5. **Revisar la pila.**
   ```bash
   node "${CLAUDE_SKILL_DIR}/scripts/revisar-pila.mjs" --ids height-fog,rim-light,spot-light --destino celular
   ```
   Si sale con 1, cambia por la versión barata o quita, y vuelve a correrlo. Los avisos de movimiento y destellos se
   vuelven parte del plan, no se borran.
   **Listo cuando** sale con 0.

6. **Entregar.** El bloque de abajo, un recibo de una línea («12 palabras, 14 de 16 puntos, sin choques, three 0.187.0»)
   y «¿lo apruebas?». Con «sí», agrega una línea a `memoria/bitacora.md` si existe y pasa a `escena`.
   **Listo cuando** la persona dijo «sí» o te dijo qué cambiar.

## Lo que entregas

```md
Escena: [dónde estás, qué pasa y qué se siente, en una frase]
Destino: artefacto · three 0.187.0 · 14 de 16 puntos

Versión plana: [tres a cinco formas con su color, sin efectos]. Me la enseñas antes de seguir.

Capas, en este orden, cada una con interruptor:
1. [mundo] heightmap-terrain · la isla · debes ver una costa que baja hasta el agua · medio
2. [luz] …

Con «menos movimiento»: apaga [lo que tiembla, abre el ángulo o destella].
Si no corre bien: cambia [palabra cara] por [versión barata].
No hagas: [el error típico de las dos palabras más caras].
```

Si solo preguntó cómo se llama algo, responde corto: término, qué es, dónde ponerlo, qué debe ver y la frase lista para
pegar (campo `prompt` de la ficha, con `<surface>` cambiado por su superficie). Sin lista ni aprobación.

## Cuándo leer más

- [references/traductor.md](references/traductor.md): frases de todos los días y su palabra técnica. Léelo cuando el
  buscador no entienda la frase o la persona no sepa explicarse.
- [references/familias.md](references/familias.md): las familias, qué preguntar en cada una y cómo leer una ficha.
- `assets/recetas.json`: listas completas por tipo de juego, con su orden y su versión barata.
- No abras `assets/palabras.json` entero: es enorme. Consúltalo con el buscador.

## Qué NO hace

- No escribe código ni cambia el juego: eso es `escena` y `construir-fase`.
- No ajusta números de salto, cámara o golpe: eso es `sensacion`.
- No inventa el mundo ni las misiones: eso es `mundo` e `historia-y-misiones`.
- No garantiza cómo correrá en un equipo: eso se mide con `probar-juego`.
