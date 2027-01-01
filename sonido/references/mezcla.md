# Mezcla

## Canales

Hay tres: `efectos` (.9), `ambiente` (.8) y `musica` (.5). `sonido.volumen('musica', .3)` lo cambia; la pantalla de
ajustes del motor ya trae los tres. `sonido.silencio(true)` calla todo sin perder los valores.

## Niveles de arranque

| Sonido | `nivel` o fuerza |
|---|---|
| paso | .15 a .35 |
| moneda, botón | .1 a .15 |
| golpe fuerte | .75 |
| golpe final | 1.15 |
| viento, mar | hasta .2 |

La regla práctica: con los ojos cerrados debes poder decir qué acción acaba de pasar.

## Avisos

El aviso de un rival, la falta de tiempo y «no se puede» viven en una zona que nada más use: ni la misma altura que la
música ni el mismo timbre que los pasos. Y cada uno tiene su señal visual.

## Bocinas chicas

La bocina de un celular casi no da graves. Un golpe hecho solo de grave desaparece: por eso llevan una capa de roce. Si
algo no se oye en el celular, sube su agudo, no su volumen.

## Silencio

- Baja la música uno o dos segundos antes de algo grande: `sonido.pararMusica(2)`.
- Después de una pelea, deja solo el ambiente un momento.
- Volver a poner música es otra decisión: que marque un lugar o un logro.

## Qué comprobar y quién

| Se comprueba | Quién |
|---|---|
| no suena antes del clic (`sonido.listo`) | tú |
| pausa y cambio de pestaña callan todo | tú |
| los tres volúmenes se recuerdan al volver a abrir | tú |
| gusta, no cansa, se distingue | la persona |
| se oye en su celular | la persona |

Los niveles de las recetas se midieron calculando el sonido, sin que se recorte. Eso no reemplaza escucharlas: si nadie
las oyó, escribe `[FALTA: escucharlo]`.
