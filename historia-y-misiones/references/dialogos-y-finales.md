# Diálogos y finales

## Frases que se dicen jugando

Quien juega tiene las manos ocupadas. Una frase, una idea, menos de 110 caracteres.

- **Habla desde lo que quiere.** Escribe primero su `desea`. Cada frase lo empuja o lo esconde.
- **Que conteste de lado.** «¿La calle? Será que tú creciste» dice más que «no sé de qué hablas».
- **Un oficio en la boca.** Quien amarra barcos dice «amarra bien»; quien pesa cosas dice «esto no lo sé pesar».
- **Quita la primera mitad.** Casi siempre la frase empieza donde creías que terminaba.
- **Nada de instrucciones de botones.** Eso va en la pantalla, no en la boca de un personaje.
- **Léela en voz alta.** Si te quedas sin aire, son dos frases.

## Capas por personaje

| Capa | Condición | Cuántas |
|---|---|---|
| Respaldo | ninguna | tres como mínimo, seis si se le visita mucho |
| Reacción | algo que hiciste | tres |
| Confesión | la conclusión del misterio | una, con `una: true`, o tres si solo comenta |
| Después | casi al final | tres |

El juego escoge la más específica que se cumpla, así que la reacción tapa al respaldo sin que hagas nada. Si dos tienen
el mismo número de condiciones, se turnan. Cuando una frase es indispensable para avanzar, dale una condición más que a
las otras: así sale a la primera.

## Decisiones que pesan

Una buena decisión pone dos cosas buenas a competir y deja ver el costo de las dos. Antes de escribirla:

1. ¿Alguien razonable escogería cada opción? Si no, no es decisión.
2. ¿Qué se pierde con cada una? Dilo con un personaje, no con un menú.
3. ¿Qué cambia en el lugar? Escríbelo en `cambia`.

## Finales

- **Lo provoca quien juega** usando la ley del mundo. El texto solo lo acompaña.
- **Regresa al primer lugar** y enséñalo distinto. Es barato y se siente completo.
- **Tres o cuatro frases,** con imágenes y no conclusiones. «En la bahía se prende una ventana. Luego otra.»
- **No expliques la moraleja.** Si hace falta, faltó algo antes.
- **La derrota también es del mundo** y deja volver a intentar de inmediato: «Ulme te saca del agua con un gancho».
- **Con dos finales,** ninguno es el castigo. Cada uno gana algo y deja algo.

El orden de la lista importa: sale el primero que se cumple. Pon arriba el más específico.

## Lista antes de entregar

- [ ] Cada personaje dice algo distinto al principio y al final.
- [ ] Ninguna frase repite lo que ya se ve.
- [ ] Se puede terminar sin leer nada opcional.
- [ ] Todos los nombres están en `mundo/CANON.md`.
- [ ] El final se entiende sin sonido.

---
Las cantidades son criterio propio: punto de partida, ajústalo jugando.
