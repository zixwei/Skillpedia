# Cámaras por género

| Juego | Cámara | Archivo |
|---|---|---|
| aventura, plataformas 3D | detrás | `motor/camara.js` |
| carreras, barco, vuelo | detrás, más lejos y abierta con la velocidad | `motor/camara.js` |
| explorar, disparar con precisión | desde los ojos | receta «Primera persona» de `construir-fase` |
| arena, granja, tablero | arriba | `assets/camaras.js`, vista `arriba` |
| plataformas de avance | de lado | `assets/camaras.js`, vista `lado` |
| un cuarto o tablero que cabe entero | fija | `assets/camaras.js`, vista `fija` |

## Detrás

Valores en `PARAMETROS.camara`:

| Situación | `distance` | `up` | `ahead` | `view` |
|---|---|---|---|---|
| a pie | 7.5 | 3.2 | 3 | 58 |
| carrera a pie | 8.5 | 3 | 5 | 64 |
| vehículo | 9 a 11 | 3.5 | 7 | 66 |
| interior | 4.5 | 2.4 | 1.5 | 60 |

- **Paredes y copas se le dicen aparte.** Con paredes, pásale una altura que incluya sus techos:
  `crearCamara(mundo, nivel.alturaCamara, ajustes)`, como hace `juego-por-niveles.js`; así sube en vez de atravesarlas.
  Con copas o techos redondos, pásale `estorbos`, una lista de bolas `{ x, y, z, r }`: la cámara se acerca si tapan.
- `cortar(p, rumbo)` la coloca de golpe al empezar o aparecer en otro lado. La distancia, la altura y la apertura
  siguen llegando con suavidad: es normal ver un pequeño acomodo.

## Arriba, de lado y fija

Copia `assets/camaras.js` a `juego/`. Tiene los mismos tres métodos, así que el cambio es corto:

```js
import { crearVista } from './camaras.js';
camara = crearVista(mundo, 'arriba', ajustes); camara.cortar(nivel.quien); giro = camara.rumbo;
// en cuadro, en vez de girar con el personaje:
giro = camara.rumbo; nivel.camara = giro;
```

`rumbo` mantiene «adelante» hacia arriba de la pantalla aunque la vista esté en diagonal. El cuarto argumento cambia
medidas: `crearVista(mundo, 'fija', ajustes, { centro: { x: 0, y: 0, z: 1 }, alto: 24, lejos: 22 })`.

La vista de lado supone que el camino corre por z: el nivel avanza con izquierda y derecha. `libreX` y `libreZ` son la
zona donde el personaje se mueve sin arrastrar la imagen; más grande, más calma.

Muros altos entre la cámara y el personaje lo tapan. En estas tres vistas usa paredes bajas del lado de la cámara.

## Si marea

En este orden, una cosa a la vez:

1. Quita la sacudida y la inclinación (`lean: 0`).
2. Baja la velocidad con que la vista sigue al personaje: en `juego.js`, el `.9` de `Math.exp(-dt * .9)`.
3. Baja `ahead`.
4. Lleva `view` hacia 60. Muy cerrada o muy abierta cansa.
5. En primera persona: sin balanceo de cabeza y con un punto fijo tenue al centro.
6. Comprueba que el juego vaya parejo: los tirones marean más que cualquier cámara.

El ajuste «Menos movimiento de cámara» ya arranca prendido si el sistema de la persona lo pide.
