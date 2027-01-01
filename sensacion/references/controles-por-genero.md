# Controles por género

El juego pregunta por **acciones**, no por teclas. De fábrica: `izquierda`, `derecha`, `adelante`, `atras`, `saltar`,
`usar`, `correr`, `pausa`.

| Género | Mover | Acción principal | Segunda | Celular |
|---|---|---|---|---|
| Plataformas | WASD o flechas | `saltar` (espacio) | `usar` (E): golpe | palanca + Saltar + Golpe |
| Primera persona | WASD, mirar con el ratón | `usar`: disparar o abrir | `saltar` | palanca + arrastrar para mirar + Usar |
| Carreras, barco | adelante acelera, atrás frena | `correr`: impulso | `usar` | palanca + Impulso |
| Vuelo | izquierda y derecha giran; adelante y atrás inclinan | `usar`: disparar | `correr`: turbo | palanca + Disparar |
| Arena desde arriba | WASD | `usar`: golpe | `saltar`: esquivar | palanca + dos botones |

## Mando

Solo conoce `saltar`, `usar`, `correr` y `pausa`, más las dos palancas. **Disparar o golpear con mando es `usar`.** Si
agregas `teclas: { gritar: ['KeyG'] }`, esa acción existe en el teclado y, si le pones botón, en el celular, pero no en
el mando. Diseña el juego para que se termine con esas cuatro.

## Celular

- `botones: [{ accion: 'saltar', texto: 'Saltar' }]` los crea. Dos es cómodo; más de tres estorba.
- Nada importante en las esquinas de abajo: ahí van los pulgares.
- Botones de 44 píxeles como mínimo; los del motor miden más.
- Una acción que pide tocar dos botones y la palanca a la vez no se puede hacer con dos pulgares.

## Pulsar o sostener

- `e.pulso('saltar')`: una vez por apretón. **Se gasta al preguntarlo:** pregúntalo en un solo lugar por paso.
- `e.usando('correr')`: mientras se sostiene.
- Sostener cansa y hay quien no puede: ofrece correr siempre, o que apretar una vez lo deje prendido.

## Que se aprenda solo

La pantalla de inicio dice los controles de lo que la persona tiene en la mano (`entrada.con`: `teclado`, `mando` o
`dedo`). La primera zona pide solo moverse; la segunda, la acción principal. Para cambiar teclas:
`entrada.cambiarTecla('usar', 'KeyF')`.

## Comprobar

Termina una partida con cada forma de control que prometas. El mando real solo lo puede probar la persona: si no lo
probó nadie, escribe `[FALTA: probar con mando]`.
