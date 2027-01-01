# Efectos y ambiente

## Las recetas

| Llamada | Cuándo |
|---|---|
| `paso(fuerza, suelo)` | cada media zancada (1.1 m), no en cada cuadro. Suelos: `arena`, `pasto`, `piedra`, `madera`, `metal`, `charco` |
| `salto()` · `caida(quien.golpe)` | con `quien.evento` |
| `golpe('leve' \| 'fuerte' \| 'final')` | junto a `impacto.golpe` con el mismo nivel |
| `moneda()` | sube de nota si juntas varias seguidas |
| `puerta()` · `niega()` | se abre · todavía no se puede |
| `gana()` · `pierde()` | una vez, al terminar |
| `sonido.trueno(retraso, cercania)` | del motor; conéctalo a `alTrueno` del clima |

```js
andado += Math.hypot(quien.vx, quien.vz) * h;
if (quien.enSuelo && andado > 1.1) { andado = 0; efectos.paso(Math.hypot(quien.vx, quien.vz) / 7, 'madera'); }
```

## Por qué son dos o tres capas

Un golpe creíble tiene **cuerpo** (grave, corto), **roce** (ruido que barre de agudo a grave) y a veces **cola** (una
nota que baja). Con una sola suena a pitido.

## Hacer una receta nueva

| Pieza del motor | Qué da |
|---|---|
| `sonido.golpe(fuerza, { tono, dura, retraso })` | cuerpo |
| `sonido.soplo(fuerza, { de, a, dura, q, retraso })` | ruido que barre de una frecuencia a otra |
| `sonido.nota(frecuencia, { nivel, dura, tipo, hasta, retraso, brillo })` | tono; con `hasta` se desliza |

```js
/** Palanca vieja: dos clics y un golpe hueco. */
export const palanca = sonido => { sonido.golpe(.25, { tono: 1400, dura: .04 }); sonido.golpe(.3, { tono: 1100, dura: .05, retraso: .12 }); sonido.golpe(.5, { tono: 160, dura: .25, retraso: .2 }); };
```

Reglas de oído: sube la frecuencia para lo bueno, bájala para lo malo; corto para lo frecuente, largo para lo raro;
grave para lo grande, agudo para lo chico.

## Ambiente

```js
efectos.ambiente(dt, { viento: .3 + altura * .02, mar: 1 - distanciaAlMar / 60, lluvia: clima.ahora.lluvia, motor: { giro: velocidad / tope, carga: acelera } });
```

Todo va de 0 a 1 y lo que no mandes se calla. `motor` sube y cae como si cambiara de marcha; con `null` está apagado.

Un ambiente fijo se deja de oír en un minuto. Átalo a algo: la altura, la cercanía del mar, la velocidad, el clima.

Para una capa propia: `sonido.capa('bosque', { tipo: 'bandpass', q: 2 })` crea ruido continuo,
`sonido.zumbido('planta', { onda: 'sine', voces: [[1, .5], [2, .2]] })` crea un tono continuo, y
`sonido.ajustar(nombre, nivel, frecuencia)` los mueve.
