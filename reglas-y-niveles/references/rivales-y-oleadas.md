# Rivales y oleadas

## Los cinco estados

| Estado | Qué hace | Qué debe verse |
|---|---|---|
| `quieto` | ronda cerca de su casa | camina despacio, mira a los lados |
| `alerta` | te vio; duda `duda` segundos | una señal sobre la cabeza |
| `persigue` | va hacia ti por el camino libre | corre |
| `ataca` | se detiene, avisa `aviso` s, pega, descansa | levanta el brazo **antes** |
| `regresa` | te perdió; vuelve a casa | se da la vuelta |

Solo uno a la vez, así que siempre se puede explicar por qué hizo algo: `r.estado` lo dice.

## Tipos

Escribe en `TIPOS` solo lo que cambia frente a `RIVAL` (`motor/rivales.js`):

```js
export const TIPOS = {
  guardia:  { velocidad: 2.6, vida: 2, ve: 9, color: '#7a4a8c' },
  corredor: { velocidad: 4.4, vida: 1, ve: 11, aviso: .6, color: '#b5533c' },
};
```

| Número | Qué mueve |
|---|---|
| `velocidad` | si es menor que la tuya, se puede huir |
| `ve`, `angulo`, `oye` | a qué distancia y ángulo te ve; a qué distancia te nota sin verte |
| `ataca`, `aviso`, `pega`, `descanso` | desde dónde ataca, cuánto avisa, cuánto dura el golpe y el respiro |
| `suelta` | a qué distancia te deja ir |
| `vida`, `dano` | golpes que aguanta y que quita |

Que cada tipo pida una respuesta distinta: uno que se rodea, uno que se espera, uno que se corre. Tres con más vida son
el mismo. Y que se distingan por silueta, no solo por color.

## Justicia

- `aviso` de .45 s para uno solo; sube a .6 si es rápido o si vienen varios.
- Cuida que no ataquen todos a la vez. Con más de tres encima, separa las llegadas o baja su número.
- `separar(rivales)` evita que se encimen; llámalo después de moverlos.
- Tras un golpe, quien juega tiene .9 s sin daño.

## Oleadas

```js
{ …, meta: { x: 0, z: 12, pide: 'oleadas' }, nacen: [[-10, 10], [10, 10]],
  oleadas: [[{ tipo: 'corredor', cuantos: 2 }], [{ tipo: 'corredor', cuantos: 3 }]] }
```

Empieza la siguiente al vencer la anterior, tras un respiro. Entre una y otra cambia **una** cosa: más cantidad, otro
tipo u otra puerta de llegada. `nacen` va lejos y a la vista: nadie aparece en la espalda.

Un nivel de oleadas que además estrena un tipo de rival trae dos ideas nuevas y el revisor lo marca: presenta el tipo
en el nivel anterior.

## Caminos

`crearCaminos` busca rutas alrededor de los muros. Si una puerta se abre, llama `rehacer()`; `desde-datos.js` ya lo
hace. Un rival que no encuentra ruta en más de un segundo prueba otro rumbo: si se queda atorado siempre en el mismo
lugar, el hueco es más angosto que él (.8 m).

## Disparos y jefe

Las recetas de `construir-fase` traen una fila de disparos que se reutiliza y un jefe de tres etapas. Con mando,
disparar es `usar`.
