<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Del juego web a Godot

## Contenido
1. [Qué se queda y qué se reescribe](#1-qué-se-queda-y-qué-se-reescribe)
2. [Dónde vive cada cosa](#2-dónde-vive-cada-cosa)
3. [Lo que se copia número por número](#3-lo-que-se-copia-número-por-número)
4. [Trampas al traducir](#4-trampas-al-traducir)
5. [Forward+ y Compatibility](#5-forward-y-compatibility)
6. [Orden de trabajo](#6-orden-de-trabajo)

## 1. Qué se queda y qué se reescribe
| Pieza | Qué pasa |
|---|---|
| Diseño, mundo, historia, textos, niveles | Se quedan. Si están en `historia.js` o `parametros.js`, pásalos a JSON o a constantes |
| Números de juego (velocidad, vida, tiempos) | Se quedan como punto de partida; se ajustan jugando |
| Posiciones, tamaños y ejes | Se quedan: metros, Y hacia arriba, rumbo 0 mira a +z en los dos |
| Ruido, azar con semilla, forma del terreno | Se quedan si usas `mate.gd`: da los mismos valores que `mate.js` |
| Olas | Se quedan: `mar.gd` usa los seis datos y la cuenta de `agua.js` |
| Modelos y animaciones | Pasan como `.glb`; revisa frente, escala y materiales |
| Geometría por código | Se traduce: cambia el orden de los triángulos |
| Sombreadores | Se reescriben en el lenguaje de Godot |
| Controles, cámara, choques, bucle, pantallas | Se reescriben con acciones, nodos y Control |
| Sonido | Se reescribe como muestras calculadas al abrir |
| Luz y color | Se calibran otra vez, comparando fotos de los mismos momentos |

## 2. Dónde vive cada cosa
| En la web | En el proyecto base |
|---|---|
| `juego.js` | `guiones/juego.gd` (orden de los pasos, reglas, pantallas) |
| `nivel.js` → `paso(h)` / `cuadro(dt, alfa)` | `_physics_process` a 120 por segundo / `_process` |
| `motor/mate.js` | `guiones/mate.gd` |
| `motor/agua.js` | `guiones/mar.gd` + `sombreadores/mar.gdshader` |
| `motor/terreno.js` | `guiones/terreno.gd` + `sombreadores/tierra.gdshader` |
| `motor/clima.js` y las paletas de `mundo.js` | `guiones/clima.gd` + `sombreadores/cielo.gdshader` |
| `motor/entrada.js` | `[input]` de `project.godot` |
| `motor/sonido.js` | `guiones/sonido.gd` |
| `motor/pantallas.js` y `estilo.css` | `guiones/pantallas.gd` |
| `globalThis.__juego` | `guiones/estado.gd` (`Estado.resumen`) y `pruebas/puente.gd` |

## 3. Lo que se copia número por número
- **Azar y ruido.** JavaScript hace esas cuentas con 32 bits y Godot con 64. `mate.gd` recorta a 32 y por eso coincide.
  Una prueba del plugin compara los dos con Godot de verdad. `randf()` o `FastNoiseLite` darían otro terreno.
- **Olas.** `Mar.altura(x, z, t)` es la única verdad para lo que flota, y el sombreador recibe los datos desde ese guion.
  Nunca escribas las olas dos veces. La altura de todas la mueve `Mar.fuerza`.
- **Suelo.** Escribe tu función de altura en `Terreno.altura(x, z)`: la usan la malla, el mapa del fondo y el barco.

## 4. Trampas al traducir
- **Caras invisibles.** En Godot la cara visible gira como el reloj; en three.js, al revés. Invierte dos vértices de cada
  triángulo. Si algo se ve por dentro, es esto. `cull_disabled` lo esconde, pero deja la luz al revés.
- **Izquierda y derecha.** Mirando a +z, +x queda a la izquierda. Girar a la derecha baja el rumbo.
- **Cámaras y luces miran a -z.** Usa `look_at_from_position()` o gíralas 180° para seguir algo que mira a +z.
- **Paso fijo.** Reglas y movimiento en `_physics_process`; el dibujo, en `_process`. Con interpolación activada, la
  cámara lee `get_global_transform_interpolated()`, y al mover algo de golpe se llama `reset_physics_interpolation()`.
- **Azar de las reglas.** Sale de `Estado.azar`, nunca de `randf()` ni del reloj: si no, la prueba no se repite.
- **Colores.** Un `Color` de material se escribe como se ve en pantalla. Un `vec3` de sombreador sin `source_color` es
  luz lineal: el mismo número se ve distinto.
- **Agua transparente.** Se ordena mal y pierde reflejos. En el base es opaca y pinta el fondo con el mapa de alturas.
- **Choques.** `CollisionShape3D` debe ser hija directa del cuerpo. Las formas huecas solo sirven en `StaticBody3D`.
- **Sonido en la web.** El modo normal no admite sonido generado en vivo ni efectos. Calcula las muestras al abrir en
  `AudioStreamWAV`, como `sonido.gd`.
- **Escenas.** Escribe `.tscn` cortas; la geometría pesada va en guiones.

## 5. Forward+ y Compatibility
Medido con el mismo color en los dos: **un cielo con sombreador propio sale mucho más oscuro en Compatibility**, y con él
la luz ambiente y los reflejos. Godot 4.8 toma ahí ese `COLOR` como color de pantalla y no como luz. Un gris de luz 0.20
se vio 0.49 en Forward+ y 0.20 en Compatibility. `cielo.gdshader` lo convierte cuando `salida_srgb` está activo, y
`clima.gd` lo activa solo.

| Efecto | Forward+ | Compatibility |
|---|---|---|
| Niebla con volumen, SDFGI, SSIL, SSR, VoxelGI | Sí | No |
| Estelas de partículas, desenfoque de profundidad | Sí | No |
| Niebla simple, SSAO, resplandor | Sí | Sí, con diferencias |
| Calcomanías (`Decal`) | Sí | Sí: se probó, aunque la ficha de la clase diga lo contrario |

La tabla viene de la documentación, salvo calcomanías y cielo, que se probaron aquí. Si el juego va a los dos lados,
diseña el aspecto para Compatibility y suma lo caro en un guion con `RenderingServer.get_current_rendering_method()`.

## 6. Orden de trabajo
1. Números y datos, con `Estado` y la semilla.
2. Lugar: altura del suelo y mar, sin detalles.
3. Movimiento y cámara; la persona lo prueba.
4. Reglas: ganar, perder, reiniciar. Adapta `pruebas/puente.gd`.
5. Aspecto: luz, cielo y materiales, con fotos del mismo momento en los dos motores.
6. Sonido y pantallas.

Documentación oficial (consulta: 25 de diciembre de 2026):
https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html ·
https://docs.godotengine.org/en/stable/tutorials/3d/introduction_to_3d.html ·
https://docs.godotengine.org/en/stable/classes/class_arraymesh.html
