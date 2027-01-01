# Traductor: de cómo lo dices a la palabra que se construye

63 frases de todos los días y las palabras técnicas que las vuelven algo construible. Es criterio propio: un punto
de partida, no una fórmula. La primera palabra de cada fila es la que más cambia; prueba esa sola antes de sumar otra.

La misma tabla vive en `assets/intenciones.json`, que es la que lee `buscar-palabras.mjs`.

## Índice

- [Cómo se ve](#cómo-se-ve)
- [Mundo y clima](#mundo-y-clima)
- [Cómo se siente](#cómo-se-siente)
- [Cómo suena](#cómo-suena)
- [Que corra y se lea](#que-corra-y-se-lea)
- [Cuando la frase no está](#cuando-la-frase-no-está)
- [Del mundo a lo que se ve](#del-mundo-a-lo-que-se-ve)

## Cómo se ve

| Si dicen | Empieza por | Debes ver u oír |
|---|---|---|
| «que se vea épico» | `aerial-perspective`, `landmark`, `golden-hour`, `god-rays`, `cloud-layer`, `dolly-shot` | Algo enorme al fondo, pequeño junto a ti, y luz baja que los separa |
| «que se vea realista» | `image-based-lighting`, `physically-based-material`, `soft-shadows`, `roughness-map`, `tone-mapping`, `height-fog` | La luz del cielo toca todo, cada material brilla distinto y nada queda negro plano |
| «que se vea bonito» | `color-grading`, `golden-hour`, `gradient-sky`, `aerial-perspective`, `soft-shadows`, `vignette` | Pocos colores que combinan y una luz clara que manda |
| «que se vea como caricatura» | `cel-shading`, `inverted-hull-outline`, `flat-color-material`, `rim-light`, `squash-and-stretch` | Sombras en dos tonos, borde dibujado y poses exageradas |
| «que se vea como maqueta» | `tilt-shift`, `isometric-camera`, `beveled-edges`, `soft-shadows` | Solo una franja enfocada y bordes redondeados que atrapan luz |
| «que se vea retro» | `pixelation`, `ordered-dithering`, `ps1-style`, `posterization` | Cuadros grandes, pocos colores y bordes sin suavizar |
| «que se vea de noche» | `starfield`, `neon-lighting`, `blue-hour`, `emissive-material`, `bloom` | Azul en las sombras y luces pequeñas que guían |
| «que se vea al atardecer» | `golden-hour`, `rim-light`, `god-rays`, `aerial-perspective`, `color-grading` | Sombras largas y un borde cálido en cada figura |
| «que se vea mágico» | `bloom`, `embers`, `bioluminescence`, `dust-motes`, `rim-light`, `particle-attractor` | Puntos de luz que flotan y brillan solo donde importa |
| «que se vea del futuro» | `neon-lighting`, `hologram`, `emissive-material`, `puddles`, `greebles`, `bloom` | Luz de colores sobre superficies oscuras y pulidas |
| «que se vea viejo y gastado» | `edge-wear`, `rust`, `peeling-paint`, `climbing-plants`, `decal`, `cracked-mud` | El uso se nota en las orillas, no parejo en todo |
| «que brille» | `emissive-material`, `bloom`, `fresnel-effect`, `clearcoat` | Lo que da luz tiene halo; lo demás no |
| «que no se vea plano» | `normal-mapping`, `screen-space-ambient-occlusion`, `soft-shadows`, `rim-light`, `per-instance-color-variation` | Rincones más oscuros, relieve al mover la luz y tonos que no se repiten |
| «que no se vea de plástico» | `roughness-map`, `image-based-lighting`, `edge-wear`, `specular-control`, `subsurface-scattering` | Brillos rotos y distintos en cada material |
| «que se vea mojado» | `surface-wetness`, `puddles`, `rain-ripples`, `clearcoat` | El suelo se oscurece y refleja las luces |
| «que se vea limpio y minimalista» | `flat-color-material`, `low-poly`, `soft-shadows`, `visual-hierarchy` | Formas grandes, tres colores y mucho aire |
| «que se vea de cine» | `color-grading`, `depth-of-field`, `film-grain`, `vignette`, `dolly-shot`, `three-point-lighting` | Un sujeto claro, fondo suave y cámara que se mueve con intención |
| «que no se vea vacío» | `set-dressing`, `scatter-placement`, `instanced-foliage`, `landmark`, `per-instance-color-variation` | Grupos de objetos con sentido y espacios libres a propósito, no todo parejo |
| «que el fondo se vea borroso» | `depth-of-field`, `aerial-perspective`, `rack-focus`, `vignette` | Lo importante nítido y el fondo en manchas suaves |
| «que las cosas no se repitan» | `per-instance-color-variation`, `scatter-placement`, `stochastic-tiling`, `sound-variation` | Dos árboles vecinos nunca se ven iguales |

## Mundo y clima

| Si dicen | Empieza por | Debes ver u oír |
|---|---|---|
| «agua que se vea profunda» | `water-depth-absorption`, `water-refraction`, `scrolling-normals`, `planar-reflection`, `gerstner-waves` | Clara en la orilla, azul verdoso oscuro donde no ves el fondo |
| «mar bravo» | `gerstner-waves`, `jacobian-foam`, `buoyancy`, `ship-wake`, `wind-field`, `rain` | Crestas con espuma y un barco que cabecea |
| «agua tranquila» | `planar-reflection`, `scrolling-normals`, `shoreline-foam`, `interactive-ripples` | El cielo se refleja y se rompe apenas con el viento |
| «que se sienta el viento» | `wind-field`, `vegetation-wind`, `grass-blades`, `sandstorm`, `ambience-bed` | Pasto, tela y humo se inclinan al mismo lado |
| «que haya tormenta» | `dynamic-weather`, `rain`, `lightning-bolt`, `wind-field`, `surface-wetness` | Se nubla primero, luego llueve, y el trueno llega después de la luz |
| «que haya neblina» | `height-fog`, `fog-card`, `aerial-perspective`, `distance-fog` | La bruma se queda abajo y las cimas salen limpias |
| «que se sienta frío» | `snowfall`, `snow-accumulation`, `blue-hour`, `wind-field`, `material-footsteps` | Nieve encima de las cosas, luz azul y pasos que crujen |
| «que se sienta calor» | `heat-haze`, `sand-dunes`, `golden-hour`, `distance-fog`, `sandstorm` | El aire tiembla sobre el piso y el horizonte se deslava |
| «que el mundo se sienta grande» | `aerial-perspective`, `landmark`, `level-of-detail`, `chunked-terrain`, `cloud-layer` | Capas de montaña cada vez más pálidas y algo conocido para comparar |
| «que el mundo se sienta vivo» | `vegetation-wind`, `flocking`, `crowd-simulation`, `ambience-bed`, `time-of-day-cycle`, `traffic-system` | Siempre hay algo que se mueve sin que tú hagas nada |
| «que cuente algo sin texto» | `environmental-storytelling`, `ruins`, `history-layering`, `material-culture`, `landmark` | Entiendes qué pasó por lo que quedó tirado |
| «que la gente parezca de un lugar» | `faction`, `vernacular-architecture`, `taboo`, `holiday`, `heraldry`, `material-culture` | Casas, ropa y costumbres que salen del clima y de lo que falta |
| «que haya misterio» | `foreshadowing`, `environmental-storytelling`, `fog-card`, `three-clue-rule`, `guiding-light` | Ves una pista antes de entenderla |
| «que sepa a dónde ir» | `landmark`, `guiding-light`, `leading-lines`, `breadcrumbs`, `wayfinding` | La luz y las líneas del piso apuntan a la meta |
| «que se sienta lleno de plantas» | `instanced-foliage`, `scatter-placement`, `grass-blades`, `vegetation-wind`, `god-rays` | Capas de verde: suelo, arbusto y copa |

## Cómo se siente

| Si dicen | Empieza por | Debes ver u oír |
|---|---|---|
| «que dé miedo» | `spot-light`, `height-fog`, `audio-occlusion`, `drone`, `vision-cone`, `vignette`, `film-grain` | Ves poco, oyes algo que no ubicas y sabes que te puede ver |
| «se siente ligero» | `acceleration-curve`, `fast-fall`, `camera-smoothing`, `screen-shake`, `particle-burst` | Tarda en arrancar y en frenar, y cada caída o golpe levanta algo y mueve un poco la cámara |
| «se siente pesado» | `acceleration-curve`, `fast-fall`, `landing-recovery`, `camera-smoothing`, `jump-buffering` | Arranca y frena antes, cae más rápido y el botón responde aunque te adelantes |
| «que se sienta con peso» | `anticipation`, `hit-stop`, `screen-shake`, `landing-recovery`, `squash-and-stretch`, `low-pass-muffling` | Carga, golpe, pausa mínima y polvo al caer |
| «que el golpe se sienta» | `hit-stop`, `hit-flash`, `knockback`, `particle-burst`, `screen-shake`, `sound-variation` | Todo se detiene un instante y el rival sale hacia atrás |
| «que se sienta rápido» | `fov-kick`, `radial-blur`, `camera-look-ahead`, `ribbon-trail`, `engine-sound` | El ángulo se abre, los bordes se estiran y el motor sube de tono |
| «que el salto se sienta bien» | `coyote-time`, `jump-buffering`, `variable-jump-height`, `fast-fall`, `squash-and-stretch` | El botón perdona y la caída es más rápida que la subida |
| «que los controles respondan» | `acceleration-curve`, `jump-buffering`, `camera-smoothing`, `fixed-timestep`, `frame-budget` | Pasa menos tiempo entre el dedo y el movimiento |
| «que la cámara no maree» | `camera-smoothing`, `camera-dead-zone`, `reduced-motion`, `field-of-view`, `fixed-camera` | El horizonte queda estable y nada tiembla sin motivo |
| «que sea tranquilo» | `camera-smoothing`, `ambience-bed`, `pentatonic-scale`, `golden-hour`, `drone` | Nada te apura: planos largos y pocas notas |
| «que dé tensión» | `alert-phase`, `adaptive-music`, `drone`, `low-pass-muffling`, `telegraphing` | El sonido avisa antes de que pase algo |
| «que dé ganas de otra partida» | `core-loop`, `restart-flow`, `high-score`, `risk-reward`, `short-term-goal` | Reinicias en un segundo y sabes qué harías distinto |
| «que esté difícil pero justo» | `telegraphing`, `invincibility-frames`, `difficulty-curve`, `checkpoint`, `difficulty-options` | Pierdes y sabes por qué |
| «que los rivales parezcan listos» | `finite-state-machine`, `vision-cone`, `a-star-pathfinding`, `separation-steering`, `telegraphing` | Te buscan, dudan y se reparten en vez de hacer fila |
| «que haga reír» | `ragdoll`, `squash-and-stretch`, `smear-frame`, `sound-variation`, `follow-through` | Exagera la pose y deja que las cosas reboten |
| «que se sienta premio» | `pickup-item`, `particle-burst`, `ui-pop`, `arpeggio`, `squash-and-stretch` | Vuela al marcador, el número brinca y suena una nota arriba |
| «que explote bonito» | `particle-burst`, `shockwave-distortion`, `prefractured-swap`, `debris-system`, `screen-shake`, `embers` | Destello corto, pedazos que saltan y humo que se queda |

## Cómo suena

| Si dicen | Empieza por | Debes ver u oír |
|---|---|---|
| «que suene a lugar grande» | `reverb`, `ambience-bed`, `audio-occlusion`, `spatial-audio` | El sonido tarda en apagarse |
| «que suene bajo el agua» | `low-pass-muffling`, `underwater-look`, `drone`, `water-caustics` | Se van los agudos y queda un fondo grave |
| «que la música acompañe» | `adaptive-music`, `vertical-layering`, `chord-progression`, `tempo-bpm`, `leitmotif` | Entran capas cuando sube la acción |
| «que suene triste» | `musical-mode`, `tempo-bpm`, `chord-progression`, `drone`, `leitmotif` | Modo menor, pulso lento y silencios |
| «que suene alegre» | `musical-mode`, `tempo-bpm`, `pentatonic-scale`, `arpeggio`, `step-sequencer` | Modo mayor, pulso vivo y notas cortas |
| «que no canse el sonido» | `sound-variation`, `audio-ducking`, `volume-channels`, `master-limiter` | Cada paso suena un poco distinto y nada tapa la voz |
| «que cada piso suene distinto» | `material-footsteps`, `sound-variation`, `surface-wetness` | Madera hueca, grava seca, nieve que cruje |

## Que corra y se lea

| Si dicen | Empieza por | Debes ver u oír |
|---|---|---|
| «que no se trabe» | `frame-budget`, `gpu-instancing`, `dynamic-resolution`, `level-of-detail`, `object-pooling`, `shader-precompilation` | Los cuadros por segundo dejan de caer al girar la cámara |
| «que corra en el celular» | `pixel-ratio-cap`, `blob-shadow`, `gpu-instancing`, `touch-target-size`, `virtual-joystick` | Se ve casi igual, no calienta y los botones caben en el pulgar |
| «que se entienda la pantalla» | `visual-hierarchy`, `text-size-minimum`, `contrast-ratio`, `hud`, `contextual-prompt` | Sabes tu vida y tu meta con una mirada |
| «que lo pueda jugar cualquiera» | `input-remapping`, `captions`, `not-color-alone`, `reduced-motion`, `difficulty-options` | Se juega sin oír, sin distinguir colores y con otros botones |

## Cuando la frase no está

1. Pregunta por un momento: «¿qué está pasando en la pantalla cuando se siente así?».
2. Separa en tres: qué se ve, qué se mueve y qué se oye. Busca una palabra para cada parte.
3. Nombra la superficie. «Brillo» no se construye; «clearcoat en el cofre del auto, reflejo que se mueve al girar» sí.
4. Si la frase compara con algo que ya existe, pide qué parte: el color, la cámara, el ritmo o el sonido. Describe esa parte
   con tus palabras, sin copiar personajes, nombres ni música.

## Del mundo a lo que se ve

Una decisión del mundo solo sirve si se nota al jugar. Cruza cada una con algo visible y algo jugable.

| Decisión del mundo | Se ve en | Se juega en | Palabras |
|---|---|---|---|
| Qué recurso falta | Casas, ropa y rutas hechas para cuidarlo | Lo que juntas, cambias o te roban | `scarcity`, `trade-route`, `natural-resource` |
| En qué creen | Altares, colores y lo que nadie toca | Permisos, fiestas y promesas | `pantheon`, `ritual`, `taboo` |
| Quién manda | Altura de los edificios, escudos, guardias | A dónde te dejan pasar | `social-stratification`, `heraldry`, `power-vacuum` |
| Qué grupos hay | Formas y colores que se repiten por grupo | A quién ayudas y qué te cuesta | `faction`, `material-culture`, `side-quest` |
| Qué pasó antes | Capas: lo nuevo encima de lo roto | Pistas que cambian lo que sabes | `history-layering`, `ruins`, `environmental-storytelling` |
| Qué clima manda | Techos, plantas y desgaste | Cuándo conviene salir | `microclimate`, `vernacular-architecture`, `dynamic-weather` |
| Qué no se sabe | Un lugar visible al que aún no llegas | Una pregunta que jala hacia adelante | `landmark`, `foreshadowing`, `three-clue-rule` |
