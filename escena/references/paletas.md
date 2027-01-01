# Hacer una paleta propia

El motor trae seis (`atardecer`, `mediodia`, `amanecer`, `noche`, `nublado`, `tormenta`). Sirven para empezar; un juego
con carácter usa la suya. Se pasa como objeto: `crearMundo(lienzo, { palette: MI_PALETA })`.

## Los campos

Los colores van en luz lineal `[r, g, b]`, no en `#hex`: `.5` lineal se ve bastante claro. Para convertir uno:
`new THREE.Color('#e2543d').toArray()`.

| Campo | Qué hace | Rango útil |
|---|---|---|
| `sun` | hacia dónde está el sol `[x, y, z]`; `y` es la altura | `y` de .1 a .75 |
| `sunColor`, `power` | color y fuerza del sol | fuerza: 1 tormenta, 3 nublado, 7 a 9 día |
| `zenith` | cielo arriba | más oscuro que `horizon` |
| `horizon` | cielo abajo **y color de la niebla** | es el color que más se ve |
| `glow` | halo alrededor del sol | puede pasar de 1 al atardecer |
| `ground` | luz que rebota del suelo | parecido al color de tu piso |
| `haze`, `hazeHeight` | cuánta niebla y hasta qué altura (m) | `haze` de .0002 (nítido) a .0035 (espeso) |
| `exposure` | brillo general | .6 de día, 1.3 de noche |
| `shade` | tinte de las sombras | cerca de 1: `[.90, .97, 1.10]` enfría |
| `stars`, `clouds` | estrellas (0 a 1) y nubes (1 normal) | |

## Pasos

1. **Escoge `horizon`.** Es la emoción del lugar.
2. **Pon el sol en contraste:** cálido si el horizonte es frío, o al revés.
3. **`zenith`:** el mismo tono del horizonte, más oscuro y más saturado.
4. **`ground`:** el color de tu suelo, a un tercio de su brillo.
5. **Ajusta `exposure` al final,** cuando lo demás ya se ve bien junto.
6. **Escoge el acento** fuera de esa familia de colores, para que lo importante salte.
7. **Comprueba en grises:** si el personaje se pierde, cambia su claridad, no su tono.

## Una probada

```js
export const HELADA = { sun: [.72, .24, .65], sunColor: [1, .84, .70], power: 5.2, zenith: [.20, .33, .52],
  horizon: [.70, .78, .86], glow: [.75, .55, .42], ground: [.42, .47, .54], haze: .0034, hazeHeight: 70,
  exposure: .70, shade: [.90, .97, 1.10], stars: 0, clouds: 1.15 };
```

Mañana fría con sol tibio y bruma baja. El personaje va de rojo y la ventana de la torre, de naranja: dos cosas cálidas
en un mundo azul. En `assets/direcciones.js` hay otras dos, con su suelo a juego.

## Cambiar de hora

`mundo.mezclarPaletas(A, B, t)` pasa de una a otra sin corte. La dirección del sol no cambia, así que usa el mismo `sun`
en las dos o la luz y las sombras no van a coincidir.

## Colores que todos distinguen

No separes amigo de enemigo solo con rojo y verde: agrega forma, movimiento o icono. En los textos, contraste de 4.5 a 1
como mínimo ([WCAG 2.2, criterio 1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum), consultado el 2026-12-25).
