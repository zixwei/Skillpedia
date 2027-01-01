# Impacto

Un golpe se siente por cuatro cosas juntas y chicas: el otro reacciona, suena, el tiempo se detiene un instante y la
cámara acusa. La reacción pesa más que las otras tres.

## Los tres niveles

| Nivel | Cuándo | Pausa | Sacudida |
|---|---|---|---|
| `leve` | caída alta, roce | 0 | .12 |
| `fuerte` | golpe dado o recibido | .05 s | .32 |
| `final` | rival vencido, algo grande se rompe | .11 s | .55 |

Son puntos de partida nuestros. Una pausa de más de .12 s ya se siente como que el juego se trabó.

Los topes viven en `assets/impacto.js`: al menos .3 s de juego entre dos pausas y .6 de sacudida por segundo. Sin eso,
pelear contra tres rivales se vuelve cámara lenta.

## Conectarlo

```js
import { crearImpacto } from './impacto.js';
const impacto = crearImpacto({ camara: () => camara, ajustes }); // función: la cámara se vuelve a crear al cambiar ajustes

// en el paso del nivel, primera línea:
if (impacto.paso(h)) return;
// al pegar:
impacto.golpe(muere ? 'final' : 'fuerte'); efectos.golpe(muere ? 'final' : 'fuerte');
// al empezar partida:
impacto.reiniciar();
```

La pausa detiene las reglas, no el dibujo: la cámara y las partículas siguen. Como corre dentro del paso fijo, la misma
partida se repite igual.

## La reacción

- El rival retrocede y se nota de dónde vino el golpe. En `desde-datos.js` sale a 7 m/s y se frena solo.
- `muneco.golpear()` mueve el brazo; `muneco.aterrizar(quien.golpe / 12)` aplasta al caer.
- Unas partículas en el punto de contacto, no en todo el cuerpo.
- Quien recibe tiene .9 s de respiro antes de otro golpe.
- **El rival avisa antes de pegar** (`aviso`, .45 s). Un golpe sin aviso no se siente fuerte: se siente injusto.

## Destellos

Nada parpadea más de tres veces por segundo, ni la pantalla completa en blanco al pegar
([WCAG 2.2, criterio 2.3.1](https://www.w3.org/TR/WCAG22/#three-flashes-or-below-threshold), consultado el
2026-12-25). Cumplirlo baja el riesgo; no permite decir que el juego es seguro para todas las personas.

## Vibración del mando y del celular

El motor no la trae. No la prometas.
