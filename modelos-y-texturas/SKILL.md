---
name: modelos-y-texturas
description: >-
  ES: Hace con código los personajes, objetos y superficies de tu juego 3D: proporciones, silueta, ropa, casas, barcos,
  cofres, ladrillo, madera, metal y letreros, sin descargar nada. Si conviene traer algo de fuera, dice de dónde, revisa
  la licencia, lo anota en el registro y prepara los créditos y el borrador de la declaración de IA. Úsala cuando digan
  «hazme el personaje», «ponle una casa», «el piso se ve de plástico», «bajé este modelo, ¿lo puedo usar?», «¿de dónde
  saco modelos gratis?», «haz los créditos», aunque no digan «modelo». No es para luz ni efectos (escena) ni para
  sonidos hechos con código (sonido). EN: Builds characters, props and surfaces in code, and checks and logs the license
  of any outside asset. Use when «make my character», «add a house», «can I use this model», «write the credits».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep Bash(node "${CLAUDE_SKILL_DIR}/scripts/registro.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# modelos-y-texturas

Primero se hace con código: pesa poco, combina con todo y no debe permiso a nadie. Lo de fuera entra cuando de verdad
hace falta, con su licencia comprobada.

## Reglas

1. **Lee antes:** `arte/FICHA.md`, `DISENO.md`, `mundo/CANON.md`, `recursos/REGISTRO.md`, `memoria/voz.md` y
   `memoria/aprendizajes.md`, si existen. Sin proyecto, ayuda igual y ofrece `empezar` una vez.
2. **Silueta antes que detalle.** Si en negro no se reconoce qué es, ningún color lo salva.
3. **Todo material pasa por `mundo.material()`** o `materialPintado(mundo)`. Uno suelto no recibe niebla ni luz del
   cielo y se ve pegado encima.
4. **Nada de fuera sin fila en `recursos/REGISTRO.md`.** «Es gratis» no es una licencia. Si no puedes comprobarla, no
   entra. Lo de «no comercial» sale si el juego se vende o lleva anuncios.
5. **Tú no descargas de sitios con candado ni automatizas un navegador.** Das el enlace oficial, la persona baja el
   archivo y lo pone en `juego/`.
6. **Generadores solo si ya están conectados,** diciendo antes qué va a crear y cuánto cuesta. Sin «sí» en ese mismo
   turno, no se gasta nada. Si no puedes consultar el costo, dilo.
7. **Llaves solo como `${VAR}`.** Nunca las pidas en el chat ni las escribas en un archivo.
8. **No se copia a nadie.** Ni personajes, ni logotipos, ni autos con marca, ni caras de personas reales sin permiso.
   La idea general es libre; su forma reconocible, no.
9. **Muchos iguales, una sola orden de dibujo.** Objetos con `sembrar`; más de cinco personajes con `compactar`.
10. No somos asesoría legal: si hay dinero de por medio y dudas, recomienda que lo vea alguien que sepa.

## Pasos

1. **Decidir qué hace falta.** Lista lo que se ve en el primer nivel, no en todo el juego. Marca qué se toca, qué estorba
   y qué solo adorna. **Listo cuando** la lista tiene diez cosas o menos.

2. **Escoger el camino de cada una.**

   | Si es… | Camino |
   |---|---|
   | casa, barco, faro, cofre, roca, árbol, letrero | código: `assets/objetos.js` y `motor/modelar.js` |
   | personaje estilizado | código: `motor/personaje.js` y `assets/vestuario.js` |
   | piso, muro, madera, tejas, metal | código: `assets/texturas.js` |
   | cara realista, animal con detalle, ropa con pliegues | recurso de fuera, o cambia el estilo |
   | letra especial | tipografía con licencia OFL y su archivo |

   **Listo cuando** cada cosa tiene camino y ninguna depende de algo que no se ha conseguido.

3. **Hacer la forma.** Copia a `juego/` solo las funciones que uses y cambia medidas y colores según la ficha. Guía:
   [references/formas.md](references/formas.md). **Listo cuando** se reconoce en la foto sin efectos (tecla 0).

4. **Hacer el personaje.** Proporción, ropa y una pieza que lo distinga, con
   [references/personajes.md](references/personajes.md). **Listo cuando** se distingue de los rivales a veinte metros y
   sus pies no patinan al caminar.

5. **Dar superficie** con [references/superficies.md](references/superficies.md). **Listo cuando** se ve bien de cerca y
   a lo lejos no hormiguea.

6. **Traer algo de fuera, si toca.** Sigue [references/recursos-de-fuera.md](references/recursos-de-fuera.md) y escribe
   la fila **antes** de usarlo. **Listo cuando** tiene enlace, licencia, crédito e IA «sí» o «no».

7. **Revisar el registro.**
   `node "${CLAUDE_SKILL_DIR}/scripts/registro.mjs" --juego juego --registro recursos/REGISTRO.md`
   Agrega `--destino celular` o `--destino escritorio` si va a una tienda. **Listo cuando** sale 0.

8. **Créditos y declaración.** El mismo comando imprime los dos textos. Los créditos van a la pantalla del juego; la
   declaración de IA la revisa y la envía la persona. **Listo cuando** leyó ambos y corrigió lo que no era cierto.

9. **Entregar** con foto, este recibo y «¿lo apruebas?».

   ```text
   Hechos con código: guardafaros, barca, faro, 3 casas
   De fuera: 1 (sonido no, letra sí: OFL)
   Registro: pasa · Órdenes de dibujo: [las que diga __juego.info().llamadas]
   Falta: [lo que falte]
   ```

   Con «sí», una línea en `memoria/bitacora.md`. **Listo cuando** respondió.

## Cuándo leer más

- [references/formas.md](references/formas.md): cómo armar un objeto, los diez que ya vienen y cuánto dibujar.
- [references/personajes.md](references/personajes.md): proporciones, vestuario, algo en la mano, grupos y modelos con
  huesos.
- [references/superficies.md](references/superficies.md): ladrillo, tablones, tejas, metal, letreros e imágenes.
- [references/recursos-de-fuera.md](references/recursos-de-fuera.md): dónde buscar, qué licencia pasa, generadores y
  cómo declarar la IA.

## Qué NO hace

- No descarga ni compra por ti, ni conecta servicios.
- No decide luz ni paleta (skill `escena`).
- No promete personajes realistas: con código salen estilizados.
- No envía formularios a tiendas; te deja el borrador.
