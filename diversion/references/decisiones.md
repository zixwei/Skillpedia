# Decisiones que valen

## Contenido
1. [Cómo saber si es una decisión](#cómo-saber-si-es-una-decisión)
2. [Seis moldes](#seis-moldes)
3. [La tabla de equilibrio](#la-tabla-de-equilibrio)
4. [Una opción gana siempre: qué hacer](#una-opción-gana-siempre-qué-hacer)

## Cómo saber si es una decisión

Pregunta estas cuatro, en orden. La primera que falle es la que se arregla.

1. **¿Hay por lo menos dos caminos que alguien razonable tomaría?** Si no, es una orden.
2. **¿La respuesta cambia según el momento?** Si siempre es la misma, se aprende una vez y deja de existir.
3. **¿Se sabe lo suficiente para elegir?** Sin pistas es un volado. Enseña el riesgo antes, no después.
4. **¿Se nota lo que elegiste?** Algo debe verse, oírse o faltar a los pocos segundos.

Tres decisiones bastan en un juego de cinco a diez minutos; es nuestro punto de partida, no una ley. Que una sea grande
(cambia el resto de la partida) y las otras chicas (cada pocos segundos).

## Seis moldes

| Molde | La pregunta del jugador | Ejemplo | Costo típico |
|---|---|---|---|
| Riesgo por premio | ¿Voy por eso ahora? | una llave junto al guardia dormido | te pueden ver |
| Gastar o guardar | ¿Lo uso aquí o más adelante? | dos cuerdas para tres barrancos | te falta después |
| Rápido o seguro | ¿Corto camino? | cruzar el hielo delgado o rodearlo | se rompe |
| Saber o esconderse | ¿Prendo la luz? | ves la cueva y la cueva te ve | te encuentran |
| Seguir o retirarse | ¿Una más? | cargar otra piedra antes de que suba la marea | pierdes lo que llevas |
| Esto o aquello | ¿A quién ayudo? | dos llamadas y un solo viaje | la otra queda sin atender |

Los moldes se combinan con un recurso que ya existe. Un farol que gasta aceite ya trae «gastar o guardar»; si además
atrae algo y enseña algo, trae «saber o esconderse» sin un sistema nuevo.

## La tabla de equilibrio

Una opción por renglón, una situación por columna y un número del 0 al 3: qué tan bien le va. Los números son tu mejor
estimación; después los corriges con lo que pase al jugar.

```json
{
  "opciones": ["Cruzar el hielo", "Rodear"],
  "contra": ["Con prisa", "Con carga pesada", "De noche"],
  "valores": [[3, 0, 1], [0, 3, 2]]
}
```

- El script avisa si un renglón es igual o mejor que todos los demás (gana siempre), si uno nunca conviene y si dos son
  iguales.
- Con `--rivales`, las columnas son lo que hace el otro y también elige. Sale la mezcla que usaría alguien que juega muy
  bien: si a una opción le toca casi nada, está de adorno. Sirve para armas, movimientos de un jefe o cartas.
- Que cada opción le gane a otra (A a B, B a C, C a A) evita que una mande, pero es delicado: un número que suba un poco
  puede volverla invencible. Mueve uno a la vez y vuelve a correr la tabla.

## Una opción gana siempre: qué hacer

De lo más barato a lo más caro. Prueba el primero que se pueda.

1. **Súbele el costo:** tarda más, hace ruido, gasta algo.
2. **Dale una situación donde pierda** y ponla en el nivel, a la vista.
3. **Premia a la otra:** que la opción olvidada dé algo que ninguna otra da.
4. **Avisa mejor.** A veces la otra ya convenía y nadie lo supo.
5. **Quítala.** Dos opciones con sentido valen más que cinco de adorno.

Si nadie usa una opción porque no la descubrió, el problema es de enseñanza: skill `reglas-y-niveles`.
