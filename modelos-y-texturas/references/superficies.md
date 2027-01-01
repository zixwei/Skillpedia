# Superficies

Copia de `assets/texturas.js` a `juego/texturas.js` las que uses. Son materiales calculados: no pesan, no se estiran y
no piden licencia.

| Función | Qué cambia |
|---|---|
| `ladrillo(mundo, { color, junta, alto, ancho })` | tamaño de la pieza en metros |
| `tablones(mundo, { color, ancho, largo })` | tablas a lo largo |
| `tejas(mundo, { color, paso })` | también sirve de escamas |
| `metal(mundo, { color, oxido, gasto })` | `gasto` de 0 (nuevo) a 1 (oxidado) |
| `letrero(mundo, 'Puerto Alba', { ancho, alto, fondo, tinta })` | devuelve el objeto completo, con texto |

```js
import { ladrillo, letrero } from './texturas.js';
const muro = new THREE.Mesh(new THREE.BoxGeometry(6, 3, .4), ladrillo(mundo, { color: '#8f6b52' }));
const cartel = letrero(mundo, 'Muelle 3', { ancho: 1.6, alto: .5 }); cartel.position.set(0, 2, 1);
```

**Para cosas quietas.** El dibujo sigue la posición en el mundo: si el objeto se mueve, la superficie se desliza sobre
él. Para algo que camina o navega, usa color por vértice (`pintar`).

## Que no parezca plástico

- `roughness` de .8 a 1 en casi todo; una sola cosa brillante por zona.
- Dos tonos cercanos en lugar de uno liso: `pintar(geo, color, { variar: .2 })`.
- Oscuro abajo y en las uniones: `{ sombra: .3 }`.
- El relieve es fino, de milímetros. Si se nota desde diez metros, es demasiado.

## Que no hormiguee

Un dibujo más fino que un píxel parpadea a lo lejos. Las de aquí se apagan con la distancia. Si haces una, mide el píxel
con `fwidth` y desvanece el detalle antes de llegar a él.

## Imágenes

`mundo.textura('texturas/arena.webp')` la carga y `await mundo.lista()` espera. Úsalas de 1024 píxeles o menos, que se
repitan sin costura, y con su fila en el registro.

El letrero usa la letra del sistema: cambia un poco entre aparatos. Si debe ser idéntica, trae una tipografía OFL y
guarda su licencia al lado.
