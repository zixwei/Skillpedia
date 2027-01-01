<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# El guion de la partida

`pruebas/partida.mjs` cuenta cómo se gana y cómo se pierde tu juego. `jugar.mjs` lo repite cada vez y avisa el día que
un cambio lo rompe. Es código tuyo: corre en tu computadora, así que no pegues uno de un desconocido.

## Contenido
1. [La forma](#1-la-forma)
2. [Lo que puedes pedir](#2-lo-que-puedes-pedir)
3. [Navegar hacia una meta](#3-navegar-hacia-una-meta)
4. [Otros tipos de juego](#4-otros-tipos-de-juego)
5. [Fotos](#5-fotos)
6. [Errores comunes](#6-errores-comunes)

## 1. La forma
```js
export default {
  async gana(j)   { /* juega hasta que resultado sea 'gana' */ },
  async pierde(j) { /* juega hasta que resultado sea 'pierde' */ },
  fotos: [{ nombre: 'cerca del faro', hacer: async (j) => { /* llega al momento */ } }],
};
```
Antes de cada función el juego ya está reiniciado. No tienes que devolver nada: el script lee `estado().resultado`.
Si tu juego no se puede perder, escribe `pierde: null` y saldrá «NO MEDIDO». Si solo lo omites, no pasa: puede ser un
olvido.

## 2. Lo que puedes pedir

| Llamada | Qué hace |
|---|---|
| `await j.avanzar(s)` | mueve el juego `s` segundos sin esperar tiempo real; devuelve el estado |
| `await j.entrada({ x, y, saltar: true })` | deja puestas esas acciones hasta que las cambies; `null` suelta todo |
| `await j.estado()` | posición, tiempo, metas, `pantalla` y `resultado` |
| `await j.reiniciar(semilla)` | empieza otra partida con ese mapa |

`x` va de izquierda (-1) a derecha (1); `y`, de atrás (-1) a adelante (1), vistos desde la cámara. Saltar cuenta al
pulsar: para saltar otra vez manda primero `null`.

## 3. Navegar hacia una meta
`assets/partida.mjs` trae `irHacia(j, x, z)` completo. La idea:

1. Mira dónde estás y dónde está la meta. La resta da el rumbo.
2. La palanca se mueve según la cámara, y `estado()` del esqueleto no dice hacia dónde mira. Se deduce: empuja una
   décima de segundo y ve hacia dónde te moviste.
3. Gira la palanca lo que falte y repite cada décima.
4. Si casi no avanzaste en cinco intentos, hay un estorbo: rodea y salta un momento.
5. Detente al llegar o al pasar 40 segundos. Sin ese tope, una meta imposible dejaría la prueba dando vueltas.

```js
async gana(j) {
  let e = await j.estado();
  while (!e.resultado && e.metas.length) e = await irHacia(j, ...e.metas[0]);
}
```
Ese ciclo corto se queda dando vueltas si una meta no se alcanza; el del archivo tiene un máximo de intentos.

Para que funcione, `estado()` debe decir dónde están las metas que faltan. Si tu juego no lo dice, agrégalo en
`nivel.js`: es la misma información que ve quien juega.

## 4. Otros tipos de juego

| Juego | Cómo gana el guion | Cómo pierde |
|---|---|---|
| Barco o vuelo | corrige el rumbo cada medio segundo; empieza a girar antes, porque tarda en responder | choca a propósito o deja correr el tiempo |
| Oleadas | busca al rival más cercano, se acerca, pega y se aleja | se queda quieto |
| Carrera | sigue los puntos de la pista en orden | se detiene |
| Pistas y diálogos | visita cada pista y usa la acción `usar` | si no se pierde, `pierde: null` |

No le des trucos: nada de mover al jugador por dentro ni cambiar la vida. Si el guion gana con trampa, no prueba nada.

## 5. Fotos
Título, jugando, pausa, ajustes y final salen solas. Agrega los momentos que importan: la primera vista del lugar, el
golpe, la tormenta. El nombre se vuelve archivo en minúsculas con guiones, más el tamaño.

Para una tira de movimiento, crea varias entradas con un tiempo distinto:
```js
const tira = [0, .1, .2, .3, .4, .5].map((t, i) => ({ nombre: `salto ${i}`, hacer: async (j) => {
  await j.entrada({ y: 1, saltar: true }); await j.avanzar(.05 + t);
} }));
```

## 6. Errores comunes
- **Gana unas veces sí y otras no.** Falla la revisión de semilla: hay azar real en las reglas.
- **Gana solo con una semilla.** Prueba tres: `--semilla 1`, `--semilla 2`, `--semilla 3`.
- **El resultado es «gana» pero no pasa.** La pantalla sigue en «jugando»: a la persona nadie le avisó que ganó.
- **Tarda mucho.** `avanzar` no dibuja salvo que lo pidas; quita el segundo argumento `true`.
