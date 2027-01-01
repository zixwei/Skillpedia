# Familias: dónde buscar y qué preguntar

El vocabulario tiene 618 fichas en 34 familias. Empieza por la familia que responde a la duda de la persona y
haz **una** pregunta, la de su fila. Para ver una familia: `buscar-palabras.mjs "<texto>" --familia agua --max 12`.

## Índice

- [Lo que se ve](#lo-que-se-ve)
- [El lugar](#el-lugar)
- [Cómo se juega](#cómo-se-juega)
- [Cómo se siente](#cómo-se-siente)
- [Que se entienda y corra](#que-se-entienda-y-corra)
- [En qué orden se construye](#en-qué-orden-se-construye)
- [Cómo leer una ficha](#cómo-leer-una-ficha)

## Lo que se ve

| Familia | Fichas | Decide | Pregunta | Empieza por |
|---|---|---|---|---|
| `material` | 50 | de qué está hecha cada superficie | ¿Es áspero, pulido o mojado? ¿Nuevo o gastado? | `roughness-map`, `edge-wear`, `clearcoat` |
| `luz` | 36 | de dónde viene la luz y qué deja en sombra | ¿Qué hora es? ¿Qué debe verse primero? | `directional-light`, `rim-light`, `image-based-lighting` |
| `atmosfera` | 15 | el aire entre tú y el fondo | ¿Qué tan lejos se alcanza a ver? | `aerial-perspective`, `height-fog`, `gradient-sky` |
| `posproceso` | 18 | lo que se le hace a la imagen ya dibujada | ¿Qué falta que la luz y el material no resolvieron? | `tone-mapping`, `bloom`, `depth-of-field` |
| `estilo` | 17 | la regla de dibujo de todo el juego | ¿Se parece más a una foto, a un dibujo o a un juguete? | `cel-shading`, `low-poly`, `pixelation` |
| `particulas` | 23 | lo pequeño y pasajero: humo, chispas, estelas | ¿Qué lo provoca y cuánto dura? | `particle-burst`, `ribbon-trail`, `embers` |

## El lugar

| Familia | Fichas | Decide | Pregunta | Empieza por |
|---|---|---|---|---|
| `terreno` | 21 | la forma del suelo | ¿Se camina, se maneja o se vuela encima? | `heightmap-terrain`, `slope-based-blending`, `sand-dunes` |
| `agua` | 19 | mar, río, charco o fondo | ¿Se mira, se navega o se bucea? | `gerstner-waves`, `water-depth-absorption`, `buoyancy` |
| `clima` | 10 | lo que cae, sopla o moja | ¿Cambia mientras juegas? | `rain`, `wind-field`, `dynamic-weather` |
| `vegetacion` | 10 | pasto, árboles y algas | ¿Qué tan cerca pasa la cámara? | `instanced-foliage`, `grass-blades`, `vegetation-wind` |
| `construccion` | 15 | edificios, calles y objetos | ¿Se entra o solo se ve por fuera? | `modular-kit`, `interior-mapping`, `hero-prop` |
| `mundo-lugar` | 16 | por qué ese lugar es así | ¿Qué se ve desde lejos? ¿Qué falta aquí? | `landmark`, `biome`, `vernacular-architecture` |
| `mundo-gente` | 17 | quién vive ahí y qué cree | ¿Qué cosa nadie toca? | `faction`, `taboo`, `holiday` |
| `mundo-reglas` | 17 | qué se puede y qué cuesta | ¿Qué no puede hacer nadie? | `scarcity`, `magic-limitation`, `technology-tree` |

## Cómo se juega

| Familia | Fichas | Decide | Pregunta | Empieza por |
|---|---|---|---|---|
| `diseno` | 20 | qué haces una y otra vez y por qué sigues | ¿Qué haces cada diez segundos? | `core-loop`, `risk-reward`, `short-term-goal` |
| `niveles` | 14 | el orden y la forma de cada tramo | ¿Qué aprende la persona aquí? | `blockout`, `teach-test-twist`, `pacing` |
| `misiones` | 16 | encargos, pistas y decisiones | ¿Qué pasa si se lo salta? | `critical-path`, `three-clue-rule`, `softlock` |
| `historia` | 23 | lo que se cuenta y cómo se descubre | ¿Se puede entender sin leer? | `environmental-storytelling`, `foreshadowing`, `theme` |
| `rivales` | 45 | quién se opone, vida, puntos y objetos | ¿Cómo avisa antes de atacar? | `finite-state-machine`, `vision-cone`, `telegraphing` |
| `fisica` | 23 | qué cae, choca, flota o se rompe | ¿La física es el juego o solo adorno? | `trigger-volume`, `raycast-vehicle`, `fixed-timestep` |
| `controles` | 7 | dedo, tecla, mando | ¿Con qué lo van a jugar? | `multi-touch`, `gamepad-polling`, `physical-key-code` |
| `partida` | 11 | título, pausa, final y volver a empezar | ¿Cuánto tarda en volver a intentar? | `restart-flow`, `pause-menu`, `title-screen` |

## Cómo se siente

| Familia | Fichas | Decide | Pregunta | Empieza por |
|---|---|---|---|---|
| `sensacion` | 19 | la respuesta a cada acción | ¿Qué pasa en la pantalla al apretar el botón? | `hit-stop`, `coyote-time`, `squash-and-stretch` |
| `camara` | 16 | desde dónde ves y cómo se mueve la vista | ¿Ves al personaje o ves por sus ojos? | `third-person-camera`, `camera-look-ahead`, `fov-kick` |
| `personajes` | 10 | cómo se arma un cuerpo sin modelos comprados | ¿Se reconoce solo por su silueta? | `pivot-group`, `walk-cycle`, `capsule-primitive` |
| `animacion` | 24 | cómo se mueve ese cuerpo | ¿Pesa o flota? | `two-bone-ik`, `follow-through`, `easing-curves` |
| `sonido` | 23 | ambiente, golpes y voces | ¿Qué se oye cuando no pasa nada? | `ambience-bed`, `spatial-audio`, `sound-variation` |
| `musica` | 12 | notas, pulso y capas | ¿La música sigue a la acción o la contradice? | `tempo-bpm`, `musical-mode`, `ostinato` |

## Que se entienda y corra

| Familia | Fichas | Decide | Pregunta | Empieza por |
|---|---|---|---|---|
| `interfaz` | 7 | lo que lees mientras juegas | ¿Qué dato no puede faltar? | `hud`, `visual-hierarchy`, `objective-marker` |
| `accesibilidad` | 11 | que más gente lo pueda jugar | ¿Se entiende sin sonido y sin color? | `reduced-motion`, `captions`, `input-remapping` |
| `rendimiento` | 29 | que no se trabe | ¿Cuál es el equipo más lento que te importa? | `gpu-instancing`, `level-of-detail`, `frame-budget` |
| `pruebas` | 5 | saber si funciona antes de crecer | ¿Quién lo va a probar esta semana? | `playtest`, `vertical-slice`, `scope` |
| `capas` | 2 | prender y apagar cada efecto para compararlo | ¿Qué mejoró exactamente? | `layer-toggle`, `debug-panel` |
| `godot` | 17 | piezas que solo existen en ese motor | ¿De verdad se hará en Godot? | `packed-scene`, `signal`, `grid-map` |

## En qué orden se construye

Mundo → material → luz → atmósfera → simulación → cámara → sensación y sonido. Cada paso tapa errores del anterior si vas
al revés: un resplandor sobre un material equivocado solo hace más brillante el error.

- **Primero la versión plana:** formas y colores lisos, sin efectos. Si así no se entiende dónde estás, ningún efecto lo arregla.
- **Una palabra a la vez,** con su interruptor, para comparar con y sin ella.
- **Las palabras de diseño** (historia, misiones, mundo) no gastan gráfica, pero sí trabajo: cada misión hay que escribirla.

## Cómo leer una ficha

- **Dónde:** superficies donde se nota. Elige una y nómbrala.
- **Debes ver:** la prueba. Si no lo ves al prenderla, algo está mal puesto o sobra.
- **Costo:** nulo 0, bajo 1, medio 2, alto 4, muy alto 8. Topes: celular 10; artefacto y web 16; escritorio y Godot 24. Son
  criterio propio, sin medir en cada equipo: sirven para comparar, no para prometer cuadros por segundo.
- **Barata:** qué poner si no cabe. Muchas veces se ve casi igual.
- **Ruta:** «webgl» y «ambas» funcionan aquí. «webgpu» (la ruta gráfica nueva del navegador) no se ofrece en esta versión.
- **Hasta:** el efecto desaparece en una versión posterior de three.js. Por eso la versión está fija en 0.187.0.
- **Fuente:** la página que respalda la definición. Consultadas en diciembre de 2026.
