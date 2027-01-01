# Esquema de `HISTORIA`

Formato exacto de `juego/historia.js` y del módulo que lo lee.

## Contenido
1. La idea en tres frases
2. Campos
3. Reglas del formato
4. El módulo `motor/historia.js`
5. Cómo conectarlo
6. Qué revisa el script

## 1. La idea en tres frases

Todo lo que ocurre deja una **bandera** (una marca que dice «esto ya pasó») con su propio `id`. Las condiciones solo
preguntan por banderas: `requiere` pide que estén todas y `sin` pide que no esté ninguna. Las banderas nunca se quitan,
así que ninguna llave se pierde.

## 2. Campos

```js
export const HISTORIA = {
  version: 1,
  titulo: '…',
  mundo: { clima: 'viento' },                    // opcional: cómo empieza el lugar
  lugares:      { 'id': { nombre, requiere?, sin? } },
  personajes:   { 'id': { nombre, desea? } },
  eventos:      { 'id': { que, lugar?, requiere?, sin?, da?, cambia?, texto?, siNo? } },
  pistas:       [ { id, tipo, en, lugar?, muestra } ],
  conclusiones: [ { id, verdad, pistas, bastan?, principal? } ],
  misiones:     [ { id, titulo, objetivo, requiere?, sin?, termina, da?, cambia? } ],
  dialogos:     [ { id, quien, requiere?, sin?, una?, variantes, da?, cambia? } ],
  finales:      [ { id, titulo, resultado, requiere, sin?, texto } ],
};
```

| Campo | Qué es |
|---|---|
| `mundo`, `cambia` | datos sueltos (texto, número, sí o no) que `nivel.js` interpreta: `{ clima: 'calma' }` |
| `lugares.requiere` | cierra el lugar completo: ningún evento de ahí ocurre hasta cumplirlo |
| `eventos.que` | qué hace quien juega, escrito para quien construye; no sale en pantalla |
| `eventos.texto` | lo que se lee cuando ocurre. Si la escena lo muestra, no lo pongas |
| `eventos.siNo` | lo que se lee si todavía no se puede |
| `da` | banderas extra. Sirve cuando dos caminos distintos abren lo mismo |
| `pistas.tipo` | `ve`, `oye` o `encuentra` |
| `pistas.en` | id del evento o diálogo que la entrega |
| `pistas.muestra` | qué percibe quien juega; sirve también para una libreta de pistas |
| `conclusiones.bastan` | cuántas pistas la completan. Sin ponerlo son 2 |
| `conclusiones.principal` | `false` si es opcional: entonces tener menos de tres pistas solo avisa |
| `misiones.termina` | banderas que la completan, todas |
| `dialogos.una` | `true` para que se diga una sola vez |
| `dialogos.variantes` | frases que se turnan en orden |
| `finales.resultado` | `gana` o `pierde`. Se revisan en orden y sale el primero que se cumple |

## 3. Reglas del formato

- Los `id` van en minúsculas, sin acentos y con guiones. Eventos, pistas, conclusiones, misiones y diálogos comparten
  una sola lista: un `id` no se repite entre ellos ni con un final.
- Una misión se cierra solo si ya estaba abierta. Si alguien se adelanta, cuenta en cuanto se abre.
- Siempre hay una misión abierta hasta el final.
- El archivo solo lleva textos, números, `true`, `false`, `null`, listas y bloques. El script lo lee como datos y
  rechaza cualquier otra cosa.
- Largos máximos en caracteres: título 48, objetivo 60, texto de evento 120, frase 110, pista y verdad 160, final 320.

## 4. El módulo `motor/historia.js`

`crearHistoria(HISTORIA, { alCambiar })` devuelve:

| Pieza | Qué hace |
|---|---|
| `evento(id)` | avisa que algo pasó y devuelve un resultado (abajo) |
| `dialogo(quien)` | una frase de ese personaje con `nombre` y `texto`, o `null`; puede entregar una pista |
| `hablables(quien)` | ids de los diálogos que podría decir ahora |
| `misionActual` | la misión abierta, o `null` si ya terminó |
| `banderas`, `tiene(id)`, `pistas`, `mundo`, `final` | cómo va la partida |
| `falta(id)` | qué banderas le faltan a un evento, para prender o apagar un botón |
| `serializar()`, `cargar(datos)` | para el guardado. Con datos rotos `cargar` devuelve `false` y no cambia nada |
| `reiniciar()` | empieza de cero |

Resultado de `evento`: `{ paso, id, motivo, falta, texto, nuevas, pistas, conclusiones, misiones, cambia, final }`.
Si `paso` es `false`, `motivo` es `cerrado`, `repetido`, `terminada` o `desconocido`. `dialogo` devuelve lo mismo más
`quien` y `nombre`.

De lo que un personaje puede decir, gana lo que tiene más condiciones; si empatan, lo menos oído. No hay azar ni reloj:
los mismos eventos dan siempre la misma partida.

## 5. Cómo conectarlo

En `nivel.js`:

```js
import { crearHistoria } from './motor/historia.js';
import { HISTORIA } from './historia.js';

// dentro de crearNivel
const historia = crearHistoria(HISTORIA);
const contar = r => {
  if (!r) return;
  if (r.texto) avisar(r.nombre ? `${r.nombre}: ${r.texto}` : r.texto);
  if (r.cambia.clima) clima.ir(r.cambia.clima, 6);   // el cambio tarda 6 segundos (motor/clima.js)
  if (r.final) nivel.resultado = r.final.resultado;
};

// dentro de paso(h, e): una sola vez, cuando ocurre
if (cercaDeLosa && e.pulso('usar')) contar(historia.evento('losa-limpia'));
```

- Llama `evento` desde `paso`, nunca desde `cuadro`.
- Un evento repetido no hace nada, pero no lo llames 120 veces por segundo: usa un pulso o una entrada a la zona.
- El objetivo en pantalla es `historia.misionActual?.objetivo`.
- Agrega `mision: historia.misionActual?.id` y `banderas: historia.banderas` a `estado()` para poder probarlo.
- Guarda con `guardado.guardar('historia', historia.serializar())` y recupera con `historia.cargar(…)`.
- La derrota por golpes o por tiempo puede vivir en `nivel.js`; ponla como final solo si tiene texto propio.

## 6. Qué revisa el script

- Ids repetidos o mal escritos, campos desconocidos y archivos que no son solo datos.
- Banderas que nadie da, diálogos sin dueño y personajes que se quedan mudos.
- Conclusiones con menos de tres pistas, pistas del mismo momento o que exigen encontrarlas todas.
- Textos largos y pendientes sin resolver.
- Todas las combinaciones de eventos y diálogos: misiones, pistas, eventos o finales que nunca salen, momentos sin
  misión y puntos desde donde ya no se puede ganar. Con historias muy grandes prueba una parte y lo avisa.

Imprime la ruta más corta para ganar. No sabe de distancias, saltos ni dificultad: eso se prueba jugando.
