# La prueba en cajas grises

Sin texturas, sin luz bonita, sin música: tecla `0` apaga todas las capas. Si así da ganas de repetir, lo demás suma. Si
no, lo demás lo esconde unos minutos.

## Con robots

`pruebas/estrategias.mjs` juega varias formas con entradas, igual que `partida.mjs`:

```js
const caminar = async (j, s, o) => { await j.entrada(o); const e = await j.avanzar(s); await j.entrada(null); return e; };
export default {
  valor: (e) => (e.resultado === "gana" ? 10 + e.vida : 0),
  formas: [
    { nombre: "Siempre de frente", sinDecidir: true, jugar: async (j) => { await caminar(j, 60, { y: 1 }); } },
    { nombre: "Espera al guardia", jugar: async (j) => { await caminar(j, 4, null); await caminar(j, 60, { y: 1 }); } },
  ],
};
```

- `valor` dice qué tan bien le fue con lo que el juego de verdad premia. No inventes puntos que no existen en el juego.
- Haz una forma sin decidir por cada decisión: la que siempre hace A y la que siempre hace B.
- Un robot torpe que pierde no prueba nada. Comprueba primero que la forma que decide sí gane.

## Con personas

1. Dale el control y di solo de qué trata. No expliques nada más, ni con la cara.
2. Dos minutos. Anota momentos, no opiniones: dónde se detuvo, dónde dudó, dónde dejó de intentar.
3. Al terminar, calla cinco segundos. Si vuelve a empezar sin que se lo pidas, anota «sí».
4. Pregunta solo tres cosas: ¿qué dudaste en hacer?, ¿dónde se te hizo largo?, ¿qué harías distinto si jugaras otra vez?
5. Si puedes, repite con dos personas más que no lo conozcan. Quien lo hizo ya sabe las respuestas.

Si la única persona es quien lo está creando, vale, y se escribe así: «una persona, ya conocía el juego».

## Qué significa lo que viste

| Pasó esto | Suele faltar | Prueba primero |
|---|---|---|
| No recuerda haber dudado | una decisión | súbele el costo a lo que siempre hace |
| Dudó, pero dio igual | que se note | que el resultado aparezca en segundos |
| Se detuvo a buscar qué hacer | información | una señal en el lugar, no un letrero |
| «Se me hizo largo» en un trayecto | algo que pasar en el camino | acórtalo, o ponle un riesgo opcional |
| Perdió y culpó al juego | aviso | más tiempo entre la señal y el golpe |
| Ganó sin esfuerzo y no volvió | duda al final | un último tramo donde todavía se pueda perder |
| Volvió a empezar sola | nada | sigue; anota qué quería intentar |

Cambia una cosa y repite. Con dos vueltas sin mejora, cambia la acción principal: decorar no lo arregla.
