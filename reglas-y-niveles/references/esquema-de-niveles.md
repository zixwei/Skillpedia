# El esquema de NIVELES

`juego/niveles.js` exporta `NIVELES` (lista) y `TIPOS` (clases de rival). Todo en metros, medido desde el centro. Con
rumbo 0 se mira a +z y **x crece a la izquierda** de la pantalla. `ax` y `az` son **mitades**: `ax: 3` mide 6 metros.

## Campos

| Campo | Qué es |
|---|---|
| `id`, `nombre` | identificador y lo que lee la persona |
| `ensena` | la idea nueva: `'saltar'`, `'llaves'`, `'rival-guardia'`, `'oleadas'`… |
| `practica: [x, z]` | dónde se prueba esa idea sin riesgo |
| `suelo` | un número (piso plano), `null` (vacío: te caes) o una función `(x, z) => altura` |
| `entrada: [x, z, rumbo]` | dónde apareces y hacia dónde miras |
| `meta: { x, z, r, pide }` | la salida. `pide`: `'premios'`, `'rivales'`, `'oleadas'` o nada |
| `tiempo` | segundos; sin él no hay reloj |
| `cajas: [{ x, z, ax, az, alto, y, giro, color }]` | pisos, muros y escalones |
| `puertas: [{ id, llave, x, z, ax, az, alto }]` | cerradas hasta traer su llave |
| `llaves: [{ id, x, z }]` | `id` es el que pide la puerta |
| `rivales: [{ tipo, x, z }]` | `tipo` es una clave de `TIPOS` |
| `oleadas: [[{ tipo, cuantos }], …]`, `nacen: [[x, z], …]` | grupos que llegan y por dónde |
| `premios: [[x, z], …]` | opcionales, o la meta si `pide: 'premios'` |
| `reposos: [[x, z], …]` | si caes, regresas al último que pisaste |
| `ideas` | solo si el script no adivina bien cuáles usa el nivel |

La altura de llaves, premios y rivales no se escribe: se apoyan en lo que haya debajo.

## Un nivel corto

```js
export const TIPOS = {};
export const NIVELES = [
  { id: 'muelle', nombre: 'El muelle', ensena: 'saltar', practica: [0, 3],
    suelo: null, entrada: [0, 0, 0], meta: { x: 0, z: 14 },
    cajas: [
      { x: 0, z: 2, ax: 3, az: 4, alto: 0 },
      { x: 0, z: 3.5, ax: 1, az: .6, alto: .6 },   // se practica con suelo alrededor
      { x: 0, z: 12, ax: 3, az: 4, alto: 0 },      // hueco de 2 metros
    ] },
];
```

`assets/niveles-ejemplo.js` trae tres más largos. Copia la forma, no el lugar.

## Qué revisa el script

- La meta se alcanza con los números de `parametros.js`, con las puertas cerradas hasta tener su llave.
- Ningún salto obligatorio pide más del 85 % del máximo. Si pide más, acerca o baja la segunda plataforma.
  Es prudente a propósito: con los números de fábrica acepta huecos planos de unos 2.4 m, aunque un salto perfecto cruza
  4.
- Cada llave se puede tomar antes de su puerta, y no hay lugares de donde no se sale.
- Los premios no flotan en el vacío ni quedan donde nadie llega.
- Ningún rival a menos de 8 m de la entrada. El tiempo es al menos 1.4 veces el camino perfecto.
- Una sola idea nueva por nivel, y con lugar para practicarla.

**Lo que no ve:** objetos que se mueven, plataformas móviles, empujones ni si se entiende. Un nivel con eso se comprueba
jugándolo y con `pruebas/partida.mjs`.

Si un muro debe ser imposible de saltar, mídelo desde la caja más alta que tenga cerca, no desde el piso.
