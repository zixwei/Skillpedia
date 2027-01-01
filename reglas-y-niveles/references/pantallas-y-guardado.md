# Pantallas y guardado

## Qué va en cada una

| Pantalla | Lo indispensable |
|---|---|
| `titulo` | nombre, la meta en una frase, los controles de lo que tiene en la mano, **Jugar** |
| `jugando` | solo lo que cambia una decisión: vida, tiempo, cuántos faltan |
| `pausa` | Seguir, Ajustes, Empezar de nuevo |
| `ajustes` | volumen por canal, dificultad, menos movimiento, sin límite de tiempo; menos destellos si hay relámpagos |
| `fin` | qué pasó, por qué y un botón grande para seguir |

Se cambia con `pantallas.ir('pausa')` o con un botón `data-ir="pausa"` en el HTML. Pausar detiene las reglas,
y también se pausa solo al cambiar de pestaña. Para que calle el sonido, `alCambiar` llama
`sonido.silencio(a === 'pausa')`; `juego-por-niveles.js` ya lo hace.

- **De perder a volver a jugar: un botón y menos de dos segundos.** Es lo que más se repite.
- Al ganar un nivel, el botón dice qué sigue, no «Continuar».
- Letra de 18 píxeles o más. Un número suelto necesita su palabra: «3 vidas».
- No tapes la salida del nivel con un letrero.

## Guardar

```js
const guardado = crearGuardado('faro-de-sal'); // el nombre separa este juego de otros
guardado.guardar('llegue', cual); const cual = guardado.cargar('llegue', 0);
```

`juego-por-niveles.js` guarda hasta qué nivel llegaste y los ajustes. Guarda poco: progreso y preferencias, nunca la
posición exacta a media pelea.

- Se guarda **en ese navegador y ese aparato**. Dilo: si borra los datos o abre en otro, empieza de cero.
- Un artefacto o una ventana privada pueden no dejar guardar. El motor sigue sin error, pero no lo recuerda.
- Si cambias la forma de lo guardado, sube la versión: `crearGuardado('faro-de-sal', 2)`. Lo viejo se ignora sin error.

## Empezar de nuevo sin arrastrar nada

`empezar()` llama `nivel.desmontar()` y arma todo otra vez. Compruébalo: reinicia diez veces y compara
`__juego.info()`; `geometrias` y `texturas` no deben crecer.

## Para probar

`__juego.nivel(2)` abre el tercer nivel. `__juego.estado()` da vida, tiempo, llaves, rivales y resultado.
