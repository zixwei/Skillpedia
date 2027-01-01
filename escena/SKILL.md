---
name: escena
description: >-
  ES: Decide cómo se ve tu juego 3D y arma la primera escena: te enseña dos o tres versiones del mismo lugar hechas con
  código para que elijas mirando, escribe la ficha de arte (paleta, hora, forma que manda, contraste, qué no lleva) y
  suma luz, niebla, sombras y efectos por capas que se prenden y se apagan, con foto de antes y después. Úsala cuando
  digan «haz la primera escena», «¿cómo se va a ver?», «se ve plano», «se ve genérico», «ponle luz de atardecer»,
  «quiero otros colores», «ponle niebla», aunque no digan «arte». No es para modelar personajes ni objetos
  (modelos-y-texturas) ni para arreglar lentitud (corregir). EN: Picks the visual direction of a 3D game from live
  mini scenes, writes the art sheet and adds light and effects as switchable layers. Use when «make the first scene»,
  «it looks flat», «it looks generic», «change the colors», «add fog».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node "${CLAUDE_SKILL_DIR}/scripts/capas.mjs" *) Bash(node "${CLAUDE_SKILL_DIR}/scripts/revisar-ficha.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# escena

La persona elige mirando, no leyendo. Primero se decide luz y silueta; los efectos llegan al final y cada uno se gana su
lugar en una foto.

## Reglas

1. **Lee antes:** `DISENO.md`, `arte/FICHA.md`, `mundo/CANON.md`, `memoria/voz.md` y `memoria/aprendizajes.md`, si
   existen. Si no hay proyecto, puedes trabajar igual; ofrece la skill `empezar` una sola vez.
2. **Dos o tres direcciones de verdad distintas.** Cambian la hora, la forma que manda y el contraste, no solo el color.
   Si se confunden en una foto chica y en grises, son la misma.
3. **Primero la versión plana.** Con todas las capas apagadas se debe entender qué es el lugar y a dónde ir. Si no, el
   problema es la forma o la luz: más efectos no lo arreglan.
4. **Orden fijo:** forma, luz, color, niebla, y al final efectos. No saltes al resplandor.
5. **Toda capa tiene interruptor y foto.** Si al apagarla no se nota, se va o se corrige. Máximo un efecto de costo muy
   alto a la vez (nuestro punto de partida).
6. **Un acento.** El color más vivo queda reservado para lo que se toca, se junta o se busca.
7. **Referencias sin copia.** Si nombra un juego o una película, pregunta qué le gusta: ¿la hora, la calma, la escala?
   Usa eso, nunca su aspecto reconocible, sus personajes ni sus emblemas.
8. **Mira tú las fotos con `Read` antes de enseñarlas.** Nunca digas «ya se ve bien» sin haberla abierto.
9. No prometas calidad de estudio. Di qué se ve y qué falta.

## Pasos

1. **Sacar la emoción.** De `DISENO.md` toma la emoción y el primer lugar. Si faltan, pregunta las dos cosas juntas.
   **Listo cuando** tienes una frase como «se siente a calma, un puerto al amanecer».

2. **Armar las direcciones.** Copia `assets/direcciones.js` y `assets/direcciones.html` de esta skill a `juego/` y
   reescribe `DIRECCIONES`: mismo lugar, tres decisiones completas. Las tres del ejemplo enseñan la forma; no las
   entregues tal cual. Paletas propias con [references/paletas.md](references/paletas.md). **Listo cuando**
   `juego/direcciones.html?d=1`, `?d=2` y `?d=3` cargan sin errores.

3. **Enseñar y elegir.** Dale la página con los tres botones. De cada una di en un renglón qué se siente y qué pierde,
   y recomienda una. **Listo cuando** eligió, o mezcló dos y viste la mezcla. Borra después `direcciones.js` y
   `direcciones.html` de `juego/`: no van en el paquete.

4. **Escribir la ficha.** Completa `arte/FICHA.md`; si no existe, créala con estos renglones: paleta (tres colores que
   mandan y un acento, en `#hex`), hora y de dónde viene la luz, forma dominante, contraste (qué es lo más claro y lo
   más oscuro), materiales y **qué no lleva**. Luego, con la skill `palabras-exactas`, llena «Palabras por superficie»:
   qué superficie, qué palabras (sus ids), qué debes ver y con qué capa se apaga. Si pidió algo realista, nada se queda
   en un color parejo. Revisa:
   `node "${CLAUDE_SKILL_DIR}/scripts/revisar-ficha.mjs" --destino artefacto`
   **Listo cuando** sale 0 y dijo «sí».

5. **Construir en plano.** Pon la paleta en `parametros.js`, el terreno y las formas grandes, y apaga todo con
   `__juego.capas.plana(true)` o la tecla 0. Compón con
   [references/composicion-y-luz.md](references/composicion-y-luz.md). **Listo cuando** en la foto plana se ve la meta
   en menos de tres segundos.

6. **Sumar capas, una por una.** Las propias se agregan así, con las cuatro palabras que después lee el revisor:

   ```js
   mundo.capas.agregar('polvo', { nombre: 'Polvo', donde: 'al correr', debeVerse: 'nubecitas en los pies', costo: 'bajo', alCambiar: si => { polvo.mesh.visible = si; } });
   ```

   **Listo cuando** cada una tiene dónde se ve y qué debe verse.

7. **Comprobar que se notan.**
   `node "${CLAUDE_SKILL_DIR}/scripts/capas.mjs" --juego juego --fotos pruebas/fotos/capas`
   Si una solo sale en cierto momento (olas en la costa, lluvia en la tormenta), agrega
   `--guion pruebas/partida.mjs`, que usa las `fotos` de ese archivo. Abre los pares de antes y después. **Listo cuando**
   sale 0, o quitaste las que no se notan.

8. **Pasar el filtro de lo genérico** con [references/contra-lo-generico.md](references/contra-lo-generico.md), en
   1280×720 y en vertical 390×844. **Listo cuando** respondiste cada pregunta con algo que se ve en la foto.

9. **Entregar.** Enseña la foto plana, la foto final y este recibo; cierra con «¿lo apruebas?».

   ```text
   Escena: puerto al amanecer · dirección 2 de 3
   Capas: 7 se notan · 2 quitadas (rayos, grano)
   Archivos: juego/nivel.js, juego/parametros.js, arte/FICHA.md
   Falta: [lo que falte, sin adornos]
   ```

   Con «sí», una línea en `memoria/bitacora.md`. **Listo cuando** respondió.

### Si dice…

| Dice | Primero revisa | Después |
|---|---|---|
| «se ve plano» | altura del sol: arriba de 60° aplana | bájalo y ponlo de lado o a contraluz |
| «no se ve realista» | «Palabras por superficie» de la ficha: qué quedó sin construir | constrúyelo superficie por superficie |
| «se ve genérico» | si la forma dominante existe | cambia la silueta antes que el color |
| «está muy oscuro» | `exposure` de la paleta | luz de borde detrás del personaje |
| «no sé a dónde ir» | dónde está lo más claro | pon ahí la meta y quita lo que brille en otro lado |
| «se ve sucio» | niebla, grano y viñeta juntos | apaga dos y compara |
| «va lento» | nada de arte todavía | skill `corregir`, que mide antes |

## Cuándo leer más

- [references/composicion-y-luz.md](references/composicion-y-luz.md): encuadre, escala, silueta y luz, con números.
- [references/paletas.md](references/paletas.md): qué hace cada campo de una paleta y cómo hacer la tuya.
- [references/contra-lo-generico.md](references/contra-lo-generico.md): qué delata una escena sin decisiones y su arreglo.
- `assets/direcciones.js` y `assets/direcciones.html`: las tres miniescenas de arranque.
- `node "${CLAUDE_SKILL_DIR}/scripts/capas.mjs" --help` y `revisar-ficha.mjs --help`: todas las opciones.

## Qué NO hace

- No modela personajes ni objetos (skill `modelos-y-texturas`) ni inventa el mundo (skill `mundo`).
- No genera imágenes de referencia ni gasta créditos.
- No cambia reglas: apagar una capa nunca debe cambiar quién gana.
- No mide si corre fluido: eso es de `probar-juego`.
