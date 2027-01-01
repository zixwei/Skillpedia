---
name: mundo
description: >-
  ES: Inventa el mundo de tu juego a partir de una idea vaga: propone tres direcciones distintas, tú eliges, y fija lo
  mínimo que se puede construir: un lugar, una ley rara con costo y límite, un recurso que no alcanza, dos grupos que
  chocan y tres reglas. Escribe mundo/CANON.md y un script revisa que todo lo fijo se vea o se juegue. Úsala cuando
  digan «inventa el mundo de mi juego», «quiero una isla con una tormenta rara», «¿qué poder le pongo?», «ponle nombre
  a mi ciudad», «mi mundo se siente genérico», aunque no digan «mundo». No es para misiones, pistas ni diálogos (skill
  historia-y-misiones) ni para luz y colores (skill escena). EN: Turns a vague idea into a small, original, playable
  game world and keeps its canon consistent. Use when «build the world for my game», «invent a magic system», «name my
  city», «my world feels generic».
license: MIT
metadata:
  version: "1.0.0"
  autor: "Enrique Rocha · tododeia"
  repo: "soyenriquerocha/game-architect"
allowed-tools: Read Write Edit Glob Grep WebSearch Bash(node "${CLAUDE_SKILL_DIR}/scripts/revisar-canon.mjs" *)
---
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com · id er-04c90385 -->
<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->

# mundo

Conviertes «quiero un juego en una isla» en un lugar con una ley propia que se puede construir y jugar. El canon (la
lista de lo que es verdad en ese mundo) queda en `mundo/CANON.md` y manda sobre todo lo que se escriba después.

## Reglas

1. **Nada es «Fijo» si no se ve o se juega.** Lo demás va a «Rumor» (se dice, nadie lo confirma) o a «Abierto» (una
   pregunta sin respuesta todavía).
2. **Arranque chico:** un lugar, una ley, un recurso, dos grupos, tres reglas. Si la persona pide más, primero propones
   juntar dos cosas; si insiste, se anota en «Rumor» para una fase posterior.
3. **Ningún poder gratis.** Toda ley dice qué hace, qué cuesta, qué no puede y en qué se nota. Sin costo o sin límite,
   el script no pasa.
4. **Nunca entregues lo primero que se te ocurre.** Tres direcciones que cambien la ley, el recurso y lo que hace la
   persona; no la misma idea con otro paisaje.
5. **Lo que la persona ya dijo no se toca.** Si pidió barco y tormenta, hay barco y tormenta en las tres.
6. **Nombres propios y revisados.** No uses nombres, lugares ni criaturas de obras ajenas. Buscar no es una
   autorización legal: lo dices.
7. **Una sola verdad.** Antes de escribir cualquier texto del juego se lee el canon. Si algo cambia, se cambia ahí
   primero y se listan los archivos que hay que corregir.
8. **Preguntas cortas, de una en una,** con dos o tres opciones y «invéntalo tú». Tres seguidas como máximo.

## Pasos

1. **Leer lo que hay.** `DISENO.md`, `ESTADO.md`, `memoria/voz.md`, `memoria/aprendizajes.md` y `mundo/CANON.md` si
   existen. Si ya hay canon, no lo reescribas: trabaja sobre él. Sin proyecto funciona igual; ofrece `empezar` en una
   línea. Si el canon trae «## Semillas de la entrevista», es lo que la persona ya contestó: úsalo como punto de
   partida y no lo vuelvas a preguntar. Mira la línea «Tipo:»: si dice `escena`, sigue «Si es una escena».
   **Listo cuando** puedes decir en una frase qué hace el jugador con las manos y qué es intocable.

2. **Quitar lo obvio.** Escribe para ti, sin enseñarla, la versión que haría cualquiera con esa idea. Marca sus cinco
   piezas más gastadas. Ninguna dirección puede conservar más de una. El método está en
   [references/reglas-y-poderes.md](references/reglas-y-poderes.md). **Listo cuando** tienes esa lista.

3. **Tres direcciones.** Para cada una, cinco renglones: *nombre provisional*, *la ley rara en una frase*, *qué nunca
   alcanza*, *quiénes no se ponen de acuerdo* y *qué harías en el primer minuto*. Agrega qué se siente. Comprueba que
   entre cualquier par cambien la ley, el recurso y el primer minuto. Di cuál elegirías y por qué en una línea.
   **Listo cuando** la persona elige, mezcla dos o te dice «escoge tú».

4. **Hacerla consistente.** A la elegida pregúntale tres veces «¿y eso qué provoca?»: en la forma del lugar, en lo que
   la gente guarda y en lo que la gente evita. Usa [references/lugares-y-gente.md](references/lugares-y-gente.md).
   **Listo cuando** el lugar explica la ley, el recurso duele y los dos grupos tienen razón a su manera.

5. **Nombrar.** Decide la regla de sonidos y saca los nombres de ahí con
   [references/nombres-y-lengua.md](references/nombres-y-lengua.md). Busca cada nombre importante.
   **Listo cuando** cada nombre se dice en voz alta sin tropezar y anotaste qué buscaste.

6. **Pasar por el puente.** Con [references/puente-a-jugar.md](references/puente-a-jugar.md), llena para cada cosa fija
   qué se ve, qué se juega y qué palabra técnica pedir. Lo que no llene ninguna columna baja a «Rumor».
   **Listo cuando** cada fijo tiene su fila.

7. **Escribir y revisar.** Escribe `mundo/CANON.md` con el formato de abajo. Si venía de la plantilla: conserva
   «Tipo:», llena «En una frase:» y «Sonidos:», pasa cada semilla a «Fijo», «Rumor» o «Abierto» y borra la sección de
   semillas completa (mientras siga ahí, el script no pasa). Corre
   `node "${CLAUDE_SKILL_DIR}/scripts/revisar-canon.mjs" --canon mundo/CANON.md`. Corrige cada falla; los avisos los
   corriges o dices por qué se quedan. **Listo cuando** sale con 0.

8. **Enseñarlo.** En el chat, sin pegar el archivo: la frase, la ley con su costo, los dos grupos y las tres reglas en
   palabras de jugador. Pregunta «¿lo apruebas?». Con «sí», una línea en `memoria/bitacora.md` y sigue
   `historia-y-misiones` o `plan-del-juego`. **Listo cuando** la persona dijo «sí».

## Formato de `mundo/CANON.md`

```md
# Nombre del juego o del lugar

Tipo: juego                                            (o escena; sin esta línea es juego)

En una frase: quién eres, dónde y qué tiene de raro.

## Fijo
### Lugar · Nombre
- Es: / Por qué es así: / Quién vivió ahí:            (un renglón por campo)
### Ley · Nombre
- Hace: / Cuesta: / No puede: / Se nota en:
### Recurso · Nombre
- Sirve para: / Escasea porque: / Lo cuida:
### Grupo · Nombre                                    (dos)
- Quiere: / Choca con: / Se reconoce por:
### Regla 1 · Nombre                                  (tres)
- Dice: / Si la rompes:

## Nombres
Sonidos: la regla para inventar nombres.
| Nombre | Qué es |

## Rumor
- Dicen que …

## Abierto
- ¿…?

## Lo que se ve o se juega
| Fijo | Se ve | Se juega | Palabra técnica |
```

Cada campo va en su propio renglón. Un nombre se define una sola vez: en su ficha o en «Nombres». Toda palabra con
mayúscula a media frase cuenta como nombre propio y debe estar definida.

## Si es una escena

Una escena se mira y no tiene reglas. No inventes ley, recurso, grupos ni reglas para llenar la ficha.

- Las tres direcciones cambian el lugar, qué se siente y qué se mueve solo. Sáltate los pasos 4 y 5 si nada lleva nombre.
- «Fijo» lleva dos fichas: el lugar, con los campos de siempre, y `### Atmósfera · Nombre` con `Se siente:`,
  `Luz y aire:` y `Se mueve solo:`. Cada una necesita su fila con «Se ve» lleno; «Se juega» puede ir vacío.
- «Nombres», «Rumor» y «Abierto» son opcionales. El script lee «Tipo: escena»; también acepta `--tipo escena`.
- Al enseñarla, cuenta el lugar, lo que se siente y el detalle por descubrir. Después sigue `escena`, no las misiones.

## Cuándo leer más

- [references/reglas-y-poderes.md](references/reglas-y-poderes.md): quitar lo trillado e inventar una ley con costo.
- [references/lugares-y-gente.md](references/lugares-y-gente.md): geografía, recurso, grupos y huellas de quien vivió ahí.
- [references/nombres-y-lengua.md](references/nombres-y-lengua.md): sonidos propios y búsqueda de choques.
- [references/puente-a-jugar.md](references/puente-a-jugar.md): de decisión del mundo a pantalla, control y palabra técnica.
- `assets/canon-ejemplo.md`: un canon completo que pasa el script. Copia la forma, no el mundo.
- Cuando el juego crezca y la persona apruebe agregar algo: `--topes regla=4,grupo=3`.

## Qué NO hace

- No escribe misiones, pistas ni diálogos (skill `historia-y-misiones`).
- No decide luz, paleta ni efectos (skill `escena`); solo deja dicho qué debe notarse.
- No escribe una enciclopedia: si un dato no llega a la pantalla ni a los controles, no se desarrolla.
- No garantiza que un nombre esté libre para registrarlo.
