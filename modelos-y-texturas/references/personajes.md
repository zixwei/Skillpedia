# Personajes

## Proporción

`crearPersonaje(mundo, { alto, cabeza, ancho, piel, ropa, pantalon })`

| Carácter | `alto` | `cabeza` | `ancho` |
|---|---|---|---|
| tierno, niño | 1.35 | 1.7 | 1 |
| equilibrado | 1.7 | 1.25 | 1 |
| fuerte, guardián | 2 | .95 | 1.5 |
| misterioso, espigado | 1.95 | 1 | .8 |

Cabeza grande se lee mejor en pantallas chicas. No la escales después con `raiz.scale`: usa `alto`, para que el paso
siga coincidiendo con el suelo.

## Una pieza que lo distinga

Copia `assets/vestuario.js` a `juego/`. Trae `sombrero`, `capucha`, `orejas`, `casco`, `mochila`, `bufanda`, `capa`,
`cola` y `hombreras`.

```js
import { crearPersonaje } from './motor/personaje.js';
import { materialPintado } from './motor/modelar.js';
import { vestir } from './vestuario.js';
import { espada } from './objetos.js';

const mat = materialPintado(mundo), cuerpo = { alto: 2, cabeza: .95, ancho: 1.5, ropa: '#5b6670' };
const guardia = vestir(crearPersonaje(mundo, cuerpo), mat, [['casco'], ['hombreras', '#c9ced1']], { ...cuerpo, enMano: espada({ largo: 1.1 }) });
```

Con una o dos piezas basta. Si le pones cinco, vuelve a ser cualquiera. La persona que juegas ve la **espalda** casi
todo el tiempo: la mochila, la capa o la cola valen más que la cara.

- Quien juegas: el color de acento o el contraste más fuerte.
- Rivales: otra silueta, no solo otro color.
- Aliados: redondos, quietos, mirando hacia ti.

## Movimiento

`cuadro(dt, { velocidad, aire, subiendo })` hace el resto. La fase del paso sale de los metros recorridos: manda la
velocidad real y los pies no patinan. `golpear()` y `aterrizar(fuerza)` son los gestos que ya trae.

## Más de cinco

```js
import { compactar } from './motor/personaje.js';
const rival = compactar(vestir(crearPersonaje(mundo, cuerpo), mat, [['casco']], cuerpo), mat);
```

Junta el cuerpo en una malla con huesos. En nuestra prueba, dieciséis personajes bajaron de 470 a 46 órdenes de dibujo.
Viste **antes** de compactar.

## Un modelo de fuera con huesos

Un `.glb` con animación entra con `GLTFLoader` de `three/addons/`. Ese camino no está probado en este motor; si lo usas:
pasa cada material por `mundo.material()`, revisa que el tamaño sea en metros, apoya los pies en `altura(x, z)`, ajusta
la velocidad de la animación a los metros por segundo y comprueba que el destino permita cargar archivos sueltos. Un
artefacto de una sola pieza necesita incrustarlo, y pesa.
