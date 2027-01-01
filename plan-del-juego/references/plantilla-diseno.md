# Plantilla de DISENO.md

`tareas.mjs --diseno` revisa que estas secciones existan, tengan texto y no conserven las instrucciones entre `< >`.
Los títulos no se cambian. Puedes agregar otras secciones («Para quién», «Cambios»); el revisor no las toca.

## Contenido
1. [Vacía](#vacía)
2. [Ejemplo de juego, tamaño S](#ejemplo-de-juego-tamaño-s)
3. [Ejemplo de escena sin reglas, tamaño XS](#ejemplo-de-escena-sin-reglas-tamaño-xs)

En una escena, «Cómo se gana y cómo se pierde» se llama «Qué cambia y qué responde».

## Vacía

````markdown
# Diseño · <nombre del juego>

## La frase
<Tú haces algo, luego el mundo responde, para poder hacer lo siguiente>

## Cómo se gana y cómo se pierde
- Se gana: <una sola meta>
- Se pierde: <una sola forma de fallar, que se entienda al momento>

## Qué se siente
<una emoción principal y una secundaria>

## Destino y tamaño
<artefacto, web, escritorio, celular o godot> · <XS o S> · <cuánto dura una partida>

## Cinco situaciones
1. <la misma acción, en su caso más fácil>
2. <la misma acción, con un obstáculo>
3. <la misma acción, con prisa>
4. <la misma acción, con algo que cambia las reglas del lugar>
5. <la misma acción, en su caso más difícil>

## El primer minuto
<qué ve, qué intenta sin que nadie le explique y qué aprende>

## Sin esto no hay juego
- <lo indispensable>

## Después
- <lo que mejora el juego y puede esperar>

## Medidas
[FALTA: salto más largo y más alto que sí se logran; se miden en la fase 5]

## Para el próximo juego
- <ideas que gustaron y no caben>
````

## Ejemplo de juego, tamaño S

````markdown
# Diseño · La boya

## La frase
Tú guías un bote entre olas, luego el mar te muestra una señal, para poder acercarte al faro perdido.

## Cómo se gana y cómo se pierde
- Se gana: prender el faro después de leer las tres señales.
- Se pierde: el casco se rompe al tocar roca tres veces.

## Qué se siente
Asombro; de fondo, un poco de miedo.

## Destino y tamaño
artefacto · S · una partida dura de cinco a ocho minutos

## Cinco situaciones
1. Mar en calma: girar hacia una luz que se ve desde el inicio.
2. Dos rocas cerca: pasar por en medio sin tocar.
3. Empieza la lluvia: llegar a la segunda señal antes de que la niebla la tape.
4. El viento empuja de lado: apuntar a donde no quieres ir para llegar a donde sí.
5. Tormenta: subir la ola de frente, con el faro a la vista.

## El primer minuto
El bote ya flota y hay una sola luz al frente. Adelante la acerca; girar evita la primera roca, que está lejos y perdona.

## Sin esto no hay juego
- Bote que flota y gira, mar, rocas que dañan, tres señales, faro, pantalla de final.

## Después
- Gaviotas, estela de espuma, diario con lo que se encontró, un segundo final.

## Medidas
[FALTA: ancho mínimo entre rocas por donde el bote sí pasa; se mide en la fase 5]

## Para el próximo juego
- Bajar del bote y caminar por la isla: gustaba por el misterio, pero pide otro movimiento y otra cámara.
````

## Ejemplo de escena sin reglas, tamaño XS

````markdown
# Diseño · Invernadero a las seis

## La frase
Tú caminas entre las plantas, luego ellas voltean hacia ti, para poder verlas abrir con la luz.

## Qué cambia y qué responde
- Cambia solo: amanece y anochece en dos minutos, y el vidrio se empaña antes del sol.
- Responde: las flores giran hacia quien está a menos de tres metros.

## Qué se siente
Calma; de fondo, curiosidad.

## Destino y tamaño
artefacto · XS · un ciclo dura dos minutos y vuelve a empezar

## Cinco situaciones
1. Entrar de día y ver el pasillo completo.
2. Acercarse a una flor cerrada y verla girar.
3. Quedarse quieto mientras el vidrio se empaña.
4. Mirar hacia arriba cuando pasa la primera luz.
5. Ver las luciérnagas que solo salen de noche.

## El primer minuto
La puerta ya está abierta y la flor más grande se mueve al dar tres pasos. Nadie explica nada.

## Sin esto no hay juego
- Pasillo, vidrio, tres tipos de planta, ciclo de luz, giro hacia quien mira.

## Después
- Lluvia sobre el techo, un gato que duerme.

## Medidas
[FALTA: ancho del pasillo en el que la cámara no se mete en las plantas; se mide en la fase 5]

## Para el próximo juego
- Regar y ver crecer: gustaba por el cuidado, pero ya pide reglas.
````
