---
name: sonido
description: >-
  ES: Le pone sonido a tu juego 3D sin un solo archivo: pasos según el suelo, salto, golpe, moneda, puerta, viento, mar,
  lluvia, motor y trueno hechos con código, música que sale de una emoción (tono, modo, pulso y acordes), una capa que
  entra con el peligro, silencios y volumen por canal. Nada suena antes del primer clic. Úsala cuando digan «ponle
  música», «ponle sonidos», «no se oye nada», «la música cansa», «que suene a misterio», «el golpe suena feo», «quiero
  ruido de mar», aunque no digan «audio». No es para grabar voces ni para revisar la licencia de un sonido bajado
  (modelos-y-texturas). EN: Generates game audio in code: layered effects, ambience that follows play, mood-based music,
  a danger layer and per-channel volume. Use when «add music», «add sound effects», «there's no sound», «make it sound
  tense».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# sonido

El sonido confirma lo que hiciste y avisa lo que viene. Aquí se hace con código, así que no pesa ni pide licencias.
**Tú no puedes oírlo:** puedes comprobar que suena, cuándo y a qué nivel; si gusta, lo dice la persona con audífonos y
con la bocina del celular.

## Reglas

1. **Lee antes:** `DISENO.md` (la emoción), `juego/parametros.js`, `memoria/voz.md` y `memoria/aprendizajes.md`, si
   existen. Sin proyecto, ayuda igual y ofrece `empezar` una vez.
2. **Nada suena antes del primer clic.** El navegador lo bloquea. `sonido.iniciar()` va en el botón «Jugar».
3. **Cada acción importante suena,** y suena distinto si salió bien, si no se puede y si dolió.
4. **Ningún sonido es la única señal.** Todo aviso se ve también: hay quien juega sin volumen y quien no oye.
5. **Orden de la mezcla:** efectos arriba, luego ambiente, música al fondo. Si tapa un aviso, baja la música.
6. **Lo que se repite, varía.** Un paso idéntico cien veces cansa; las recetas ya cambian un poco cada una.
7. **El silencio también se compone.** Baja todo un momento antes de algo grande.
8. **Tres volúmenes separados,** que llegan a cero. Con otra pestaña al frente se calla solo; para la pausa, pon
   `sonido.silencio(a === 'pausa')` en `alCambiar` de `juego.js`.
9. **Nunca digas «suena bien».** Di «suena, no se corta y está a este nivel», y pide que lo escuche.
10. **Un sonido de fuera lleva su fila** en `recursos/REGISTRO.md`. Un generador de música solo se usa si ya está
    conectado, y con «sí» antes de gastar.

## Pasos

1. **Lista de lo que debe sonar.** Recorre un minuto de juego y anota cada acción, aviso y lugar. **Listo cuando** la
   acción principal, ganar, perder y el peligro están en la lista.

2. **Poner los efectos.** Copia `assets/efectos.js` a `juego/` y crea uno solo:

   ```js
   import { crearEfectos } from './efectos.js';
   const efectos = crearEfectos(sonido); // sonido ya existe en juego.js
   if (quien.evento === 'salto') efectos.salto();
   if (quien.evento === 'cae') efectos.caida(quien.golpe);
   ```

   Recetas y niveles en [references/efectos-y-ambiente.md](references/efectos-y-ambiente.md). **Listo cuando** cada
   cosa de la lista tiene su llamada.

3. **Ambiente que sigue al juego.** Una llamada por cuadro con lo que pasa ahora:
   `efectos.ambiente(dt, { viento: .4, mar: cercaDelMar })`. **Listo cuando** cambia al moverte de lugar.

4. **Música desde la emoción.** Escoge una de las seis en [references/musica.md](references/musica.md) y ponla en
   `PARAMETROS.musica`. Ofrece dos, no seis. **Listo cuando** la persona oyó ambas en el juego y eligió.

5. **Capa de peligro.** Agrega `peligro: true` a la música y, en cada cuadro, `sonido.peligro(persiguen ? 1 : 0)`. Entra
   a compás y se va sola. **Listo cuando** aparece al ser perseguido y desaparece al escapar.

6. **Silencios.** Elige uno o dos momentos: justo antes del jefe, al llegar al mirador. Se hace con
   `sonido.pararMusica(2)` y ambiente bajo. **Listo cuando** están en el código y en `DISENO.md`.

7. **Mezclar** con [references/mezcla.md](references/mezcla.md): audífonos, bocina de laptop y celular. **Listo cuando**
   la persona distingue el aviso del rival con la música puesta.

8. **Comprobar lo que sí se puede medir.** Antes del clic, `sonido.listo` es falso; después, verdadero. Prueba los tres
   volúmenes, la pausa y el cambio de pestaña. **Listo cuando** los cinco responden.

9. **Entregar** con este recibo y «¿lo apruebas?».

   ```text
   Efectos: paso (arena, madera), salto, caída, golpe, moneda, puerta
   Ambiente: viento y mar · Música: misterio · Peligro: sí · Silencio: antes del faro
   Archivos de fuera: ninguno
   Escuchado por: la persona, con audífonos · Falta: bocina del celular
   ```

   Con «sí», una línea en `memoria/bitacora.md`. **Listo cuando** respondió.

### Si dice…

| Dice | Revisa |
|---|---|
| «no se oye nada» | ¿ya hizo clic?, ¿está en silencio el aparato?, ¿el volumen quedó guardado en 0? |
| «cansa» | menos notas (`ritmo` más bajo), más acordes o tramos sin música |
| «suena a juguete» | baja `brillo`, usa un tono más grave, sube el ambiente |
| «truena» o se distorsiona | demasiados golpes a la vez: baja su nivel, no el volumen general |
| «no combina» | el `modo` antes que el `pulso` |

## Cuándo leer más

- [references/efectos-y-ambiente.md](references/efectos-y-ambiente.md): cada receta, cómo hacer una nueva y el motor.
- [references/musica.md](references/musica.md): seis emociones con sus números y cómo escribir la tuya.
- [references/mezcla.md](references/mezcla.md): niveles, avisos, silencio y qué comprobar.

## Qué NO hace

- No graba ni clona voces, ni imita la música de otro juego o artista.
- No compone canciones con letra: hace bucles cortos con acordes.
- No descarga sonidos. Si la persona trae uno, su licencia la revisa `modelos-y-texturas`.
- No decide cuánto dura la pausa de un golpe (skill `sensacion`).
