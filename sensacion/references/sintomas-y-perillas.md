# De la queja al número

Todo está en `PARAMETROS.movimiento` y llega a `crearCaminante`. En vivo se cambia `quien.A`, porque el personaje guarda
su propia copia: cambiar `parametros.js` a media partida no hace nada hasta reiniciar.

## Las perillas

| Perilla | De fábrica | Qué se siente al subirla |
|---|---|---|
| `velocidad` | 6 m/s | más rápido; también salta más lejos |
| `arranque` | .1 s | tarda en agarrar velocidad: pesado |
| `frenado` | .08 s | tarda en parar: resbala |
| `alturaSalto` | 2 m | salta más alto |
| `tiempoCima` | .38 s | sube más lento: flota |
| `caida` | 1.7 veces | cae más rápido que sube: firme |
| `controlAire` | .6 | corrige más en el aire; 0 es un salto comprometido |
| `gracia` | .12 s | todavía salta si ya salió de la orilla |
| `memoria` | .12 s | recuerda el botón si lo apretó antes de caer |
| `pendiente` | .62 | menor número, sube cuestas más empinadas |

Soltar el botón corta el salto: tocarlo da un brinco corto. Si dice «siempre salta igual», comprueba que el juego mande
`sostiene: e.usando('saltar')`.

## Quejas que engañan

- **«Pesado»** puede ser tres cosas: arranca lento (`arranque`), va lento (`velocidad`) o la cámara llega tarde. Pídele
  que solo dé vueltas: si el personaje responde y la imagen no, es la cámara.
- **«Resbala»** puede ser la animación. Los pies siguen la distancia recorrida; si cambiaste el tamaño del muñeco sin
  usar `alto`, el paso ya no coincide.
- **«Flota»:** baja `tiempoCima` primero. Subir `caida` sola deja una subida lenta y una caída brusca.
- **«Está difícil»** casi nunca es la dificultad: prueba `gracia` y `memoria` en .16 antes de tocar el nivel.
- **«Va a tirones»** suele ser rendimiento, no sensación: skill `corregir`.

## Cinco tactos medidos

Se midieron con el caminante del motor, en plano y con el botón sostenido. Son arranques propios, no reglas.

| Tacto | Llega a 90 % | Frena en | Salto real | Hueco plano |
|---|---|---|---|---|
| De fábrica | .08 s | .13 m | 1.96 m | 4.0 m |
| Ágil | .06 s | .09 m | 2.15 m | 4.1 m |
| Pesado | .23 s | .30 m | 1.27 m | 2.4 m |
| Hielo | .35 s | 1.97 m | 1.96 m | 4.7 m |
| Luna | .08 s | .11 m | 3.36 m | 7.3 m |

```js
export const TACTOS = {
  agil:   { velocidad: 7, arranque: .07, frenado: .05, alturaSalto: 2.2, tiempoCima: .34, caida: 1.9 },
  pesado: { velocidad: 4.5, arranque: .3, frenado: .22, alturaSalto: 1.3, tiempoCima: .32, caida: 2.1, controlAire: .35 },
  hielo:  { velocidad: 7, arranque: .45, frenado: .9, controlAire: .4 },
  luna:   { velocidad: 5, alturaSalto: 3.4, tiempoCima: .75, caida: 1.1, controlAire: .8 },
};
```

«Hueco plano» es el máximo con un salto perfecto. En los niveles deja bastante menos: `revisar-niveles.mjs`, de la
skill `reglas-y-niveles`, avisa cuando un hueco queda al límite.

## Suelos distintos

`quien.paso(h, dx, dz, { factor })` multiplica la velocidad: lodo .5, camino 1, impulso 1.4. Para hielo, cambia
`quien.A.frenado` al entrar y regrésalo al salir.
