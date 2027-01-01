# Tareas por fase: la lista base y cómo adaptarla

`tareas.mjs --nuevo` escribe esta lista. Aquí está qué cambiar según destino, género y tipo.

## Contenido
1. [La forma de una tarea](#la-forma-de-una-tarea)
2. [La lista base](#la-lista-base)
3. [Cambios por destino](#cambios-por-destino)
4. [Cambios por género](#cambios-por-género)
5. [Escena sin reglas](#escena-sin-reglas)
6. [Criterios flojos y su arreglo](#criterios-flojos-y-su-arreglo)

## La forma de una tarea

```json
{ "id": "F6-01", "fase": 6, "titulo": "Prender el faro termina la partida", "depende": ["F5-03"],
  "criterio": ["Con las tres señales leídas, tocar el faro muestra la pantalla de final"],
  "prueba": ["node \"${CLAUDE_PLUGIN_ROOT}/skills/probar-juego/scripts/jugar.mjs\" --juego juego --solo consola,gana"],
  "persona": false, "evidencia": "", "estado": "pendiente" }
```

- El orden de la lista es el orden de construcción. Una tarea solo depende de otras que van antes.
- `prueba`: un comando `node archivo…` por elemento, sin `&&`, `|` ni `>`. `${CLAUDE_PLUGIN_ROOT}` se escribe tal cual.
  También puedes apuntar a una prueba tuya, por ejemplo `node pruebas/puerta.mjs`.
- `persona: true`: la persona juega y contesta. Nada de lo que sigue empieza antes.
- Desde la fase 4, toda tarea lleva prueba o es compuerta.

## La lista base

| Fase | Tareas | Con qué se prueba |
|---|---|---|
| 1 Idea | la frase, ganar, perder, emoción | `tareas.mjs --diseno … --parte idea` |
| 2 Mundo | el lugar y sus reglas | `revisar-canon.mjs` |
| 3 Plan | completar el diseño; qué se decide y por qué otra partida; adaptar la lista | `tareas.mjs --diseno`, `revisar-diversion.mjs`, `--revisar` |
| 4 Escena | abrir el arranque; primer lugar plano; elegir aspecto | `jugar.mjs --solo abre,consola,semilla,controles,azar,reinicio` |
| 5 Movimiento | cajas grises; medir alcances; cámara y controles | igual, más tamaño de celular |
| 6 Reglas | ganar; perder y reiniciar; partida de prueba; decidir sirve; **compuerta 1** | `jugar.mjs` con ese guion, `estrategias.mjs`, `revisar-diversion.mjs --gris` |
| 7 Contenido | un nivel terminado; **compuerta 2**; el resto | la partida completa |
| 8 Capas finas | una por tarea (dos en XS, tres en S) | la partida, más foto antes y después |
| 9 Cierre | sonido; pantallas y guardado; accesibilidad; créditos | `accesible.mjs`, `registro.mjs` |
| 10 Entrega | medir; empacar; **compuerta final** | `medir.mjs`, `empacar.mjs` |

Las fases 4 y 5 no exigen ganar: todavía no hay reglas. Por eso su prueba usa `--solo`.

## Cambios por destino

| Destino | Qué agrega o cambia la lista base |
|---|---|
| artefacto | nada: es la lista corta |
| web | nada en la lista; al empacar sale una carpeta y un ZIP |
| escritorio | en la fase 3, saber qué programas faltan antes de construir |
| celular | lo mismo, y la medición usa las metas de celular. Agrega en la fase 5 una tarea para jugar con un solo pulgar si la idea lo permite |
| godot | hasta la compuerta 1 se prueba en el navegador, donde corregir es más rápido; la fase 7 empieza por pasar a Godot lo aprobado y desde ahí se revisa con la skill `godot` |

## Cambios por género

Sustituye títulos y criterios; el orden de las fases no cambia.

| Género | Fase 5 | Fase 6 | Fase 7 | Lo que suele fallar |
|---|---|---|---|---|
| Saltar plataformas | medir hueco y altura máximos | caer cuesta un tramo, no todo | combinar dos saltos ya aprendidos | huecos que nadie alcanza |
| Navegar o manejar | inercia, giro y freno | llegar antes que el tiempo o sin romperse | clima o curva que cambia la ruta | dar vueltas sin rumbo |
| Disparar por oleadas | apuntar y descanso entre tiros | vida, oleada ganada, oleada perdida | un rival que obliga a moverse | quedarse en una esquina y ganar |
| Explorar con misterio | caminar y acercarse a mirar | juntar pistas abre el final | una pista que contradice a otra | no saber qué falta |
| Correr sin fin | cambiar de carril o saltar | choque termina; la marca se guarda | mezclar obstáculos cada vez más seguidos | muerte que no se vio venir |
| Rompecabezas | mover y deshacer | resuelto o atorado, con reinicio al instante | una regla nueva por nivel | quedar atorado sin saberlo |
| Primera persona | girar, caminar y no marearse | la misma meta que tendría en tercera | espacios cerrados con salida clara | cámara demasiado rápida |

## Escena sin reglas

Con `--tipo escena`, `tareas.json` guarda `"tipo": "escena"` y **las fases 6 y 7 no existen**: no hay reglas ni niveles.
`--revisar` rechaza tareas ahí.

| Fase | Qué lleva |
|---|---|
| 1 a 3 | qué cambia sola y qué responde, en vez de ganar y perder; canon y plan |
| 4 Escena | el lugar plano, sin reloj ni marcador del ejemplo; en S, dos puntos de vista más; **compuerta 1: elige el aspecto** |
| 5 Movimiento | mover la mirada con teclado, ratón y dedo; recorrido de prueba |
| 8 Capas finas | un ciclo que vuelve a empezar sin corte, una respuesta a quien se acerca, las capas; **compuerta 2: la mira terminada** |
| 9 y 10 | sonido, pantallas, accesibilidad, créditos, medición y paquete |

En `pruebas/partida.mjs` se escribe `gana: null` y `pierde: null`: si faltan, la prueba cree que se te olvidaron.

Si a media construcción pide puntos o enemigos, ya es un juego: cambia `tipo` a `juego`, reescribe la frase y agrega las
fases 6 y 7 con sus compuertas antes de la 8.

## Criterios flojos y su arreglo

| Flojo | Se puede comprobar |
|---|---|
| El agua se ve bonita | La espuma aparece donde el agua toca la roca y desaparece al apagar la capa |
| El salto se siente bien | El jugador cruza un hueco de 3 m y no uno de 5 m; al caer hay polvo y un golpe sordo |
| El enemigo funciona | Persigue al verte a 14 m, avisa antes de pegar y regresa si te escondes |
| Mejorar la cámara | En 30 segundos junto a las rocas, el personaje nunca queda tapado |
| Está optimizado | La medición llega a la meta del destino en el lugar más cargado |
