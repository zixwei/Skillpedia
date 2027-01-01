# Formas

## La receta de un objeto

1. **Una forma grande** que se reconoce en negro.
2. **Una mediana** que dice para qué sirve: la puerta de la casa, la proa de la barca.
3. **Dos o tres detalles** donde va a mirar la gente. Los demás no se ven y cuestan.
4. **Exagera.** Techos más altos, puertas más anchas, asas más gordas. De lejos, lo real se ve flaco.
5. **Fúndelo.** `fundir([...])` junta las piezas y todo el objeto se dibuja de una vez.

El frente mira a +z, la base está en `y = 0` y las medidas son metros: puerta de 2, mesa de .8, persona de 1.7.

## Los que ya vienen

En `assets/objetos.js`: `barca` (con vela opcional), `faro`, `cofre`, `farol`, `casa`, `valla`, `coche`, `espada`,
`cristal` y `silueta`. En el motor: `roca`, `arbol`, `pino`, `palmera`.

```js
import { materialPintado } from './motor/modelar.js';
import { casa, faro } from './objetos.js';

const mat = materialPintado(mundo), pon = (geo, x, z, giro = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, altura(x, z), z); m.rotation.y = giro; m.castShadow = m.receiveShadow = true; mundo.scene.add(m); return m; };
pon(faro({ alto: 14, franja: '#2f6f8f' }), 30, 60);
pon(casa({ ancho: 5, techo: '#7a8f4a', semilla: 3 }), -8, 12, .6);
```

Son un arranque. Si tu juego lleva la casa tal cual, se parecerá al de otra persona: cambia la proporción antes que el
color.

`silueta([[x, y], …], grueso, color)` saca volumen de un dibujo plano: letreros, hojas, escudos, montañas de papel.

## Que choque

El dibujo no estorba solo. Agrega su muro con las medidas de la base, en mitades:
`muros.push({ x: -8, z: 12, ax: 2.5, az: 1.7, giro: .6, alto: 3 })`. Hazlo un poco más chico que lo que se ve: chocar
con aire molesta más que rozar.

## Muchos

`sembrar(mundo, geo, mat, repartir({ … }))` dibuja cien como si fueran uno. Dos o tres semillas distintas bastan para
que no se note la repetición.

## Cuánto dibujar

Techos nuestros para empezar, no de una norma. Se leen en `__juego.info().llamadas`:

| Destino | Órdenes de dibujo |
|---|---|
| celular | 150 |
| artefacto | 300 |
| escritorio | 1000 |

La sombra vuelve a dibujar cada objeto que la proyecta: lo lejano o muy chico puede ir con `castShadow = false`.

## Lo que se ilumina

La luz de un faro o farol va aparte, con `emissive`, y es donde el resplandor sí vale:

```js
const luz = mundo.material(new THREE.MeshStandardMaterial({ color: '#30353a', emissive: '#ffd27a', emissiveIntensity: 6 }));
```
