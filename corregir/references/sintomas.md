# Síntomas: causa probable, cómo comprobar, arreglo

Empieza por la comprobación. Las causas van de la más común a la más rara **según este motor**; es criterio nuestro. Los
comandos con `__juego` se escriben en la consola del navegador (F12; en Mac, Opción+Comando+J en Chrome).

## Contenido
1. [No abre o se ve negro](#no-abre-o-se-ve-negro)
2. [Se ve mal](#se-ve-mal)
3. [Choques y movimiento](#choques-y-movimiento)
4. [Reglas y rivales](#reglas-y-rivales)
5. [Lento o cada vez más lento](#lento-o-cada-vez-más-lento)
6. [Sonido](#sonido)
7. [Controles y pantallas](#controles-y-pantallas)
8. [three.js y sus archivos](#threejs-y-sus-archivos)
9. [Pasa solo a veces](#pasa-solo-a-veces)

## No abre o se ve negro

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| Se queda en «Preparando el juego» o dice que no pudo iniciar | un error al cargar un módulo | primer mensaje rojo de la consola; los demás suelen ser consecuencia | corrige ese archivo y ese renglón; casi siempre es un nombre que no se exporta o una ruta sin `./` |
| Igual, con doble clic en `index.html` | el navegador no carga módulos desde `file://` | la dirección empieza con `file://` | ábrelo con `servir.mjs` |
| Igual, sin internet | three.js viene de la red | en «Red», el archivo de three está en rojo | conéctate, o empaca con three incluido (skill `empacar`) |
| Todo negro, pero el marcador sí se ve | la cámara está dentro de algo, o la exposición o `fade` están mal | `__juego.mundo.camera.position` y `__juego.mundo.imagen` | saca la cámara; regresa `exposure` a la de la paleta y `fade` a 0 |
| Un objeto negro | normales al revés, material que refleja un color casi negro, o sombra de sí mismo | apaga la capa «sombras»; gira alrededor | `geo.computeVertexNormals()`, `side: THREE.DoubleSide` en láminas, o un color más claro |
| Un objeto no aparece | escala 0, bajo el suelo o descartado por estar «fuera de cámara» | compara su `position.y` con `altura(x, z)` | corrige la altura; en copias que se mueven, `malla.frustumCulled = false` |
| Negro de golpe tras jugar un rato | el navegador perdió la tarjeta gráfica | mensaje «context lost» | recarga; luego baja lo que gasta (sección 5) |
| Un cuadro gris o blanco que crece | una cuenta dio NaN (no es un número) | busca `NaN` en `estado()` | busca una división entre 0 o `normalize` de un vector vacío; en partículas, `drag` mayor que 0 |

## Se ve mal

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| Dos superficies parpadean o salen dientes de una en otra (z-fighting: están a la misma distancia y se pelean) | dos caras en el mismo plano o cruzadas | mueve una 10 cm: se quita | sepáralas unos centímetros, encaja una pieza dentro de la otra o borra la cara que no se ve |
| Rayas de sombra sobre una tela o lámina | la lámina se hace sombra a sí misma | apaga «sombras» | `receiveShadow = false` en esa pieza |
| Lo lejano se ve recortado, sin niebla | su material no pasó por `mundo.material()` | busca `new THREE.Mesh…Material` sin envolver | envuélvelo |
| Todo lavado o quemado | exposición alta, o colores de pantalla usados como luz | apaga «resplandor» y «color» una por una | baja `mundo.imagen.exposure`; los colores de paletas y suelo van en luz lineal |
| La sombra termina en línea recta | la sombra alcanza 40 m | camina: la línea te sigue | centra con `mundo.sombraEn(p)`; tapa el borde con niebla |
| Los pies patinan | la velocidad que recibe el muñeco no es la real | compara con `Math.hypot(vx, vz)` | pásale la velocidad real a `muneco.cuadro` |
| Un brazo o una puerta gira al revés | signo del ángulo o pivote en mal lugar | cuatro fotos separadas por 0.1 s | cambia el signo o mueve el pivote a la bisagra |
| Texto que no se lee | fondo claro detrás | foto en el lugar más claro | fondo propio o más contraste; revisa con `accesible.mjs` |

## Choques y movimiento

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| Atraviesa la pared | el objeto se dibuja, pero no está en `muros` | `quien.muros.length` antes y después de crearlo | agrega su muro; en cajas, `ax` y `az` son la mitad del lado |
| Atraviesa solo a gran velocidad | avanza más que el grosor en un paso | `velocidad / 120` contra el grosor más el radio | engrosa el muro o mide contra el tramo recorrido, como la receta de disparos |
| Choca con aire | quedó el muro de algo que ya no está | reinicia: ¿sigue? | sácalo de `lugar.muros` en `desmontar()` |
| Se atora en una esquina | dos muros lo empujan uno contra otro | empuja 3 s con el puente y mira si `x` y `z` cambian | separa los muros más que su diámetro, o júntalos en uno |
| No sube una cuesta | la pendiente pasa del límite | mide la subida: `altura` un metro adelante menos `altura` aquí | suaviza el suelo ahí o cambia `pendiente` |
| Flota o se hunde | se usó otra altura | compara `y` con `altura(x, z)` | una sola función de altura para todo; en el mar, `agua.altura` |
| El salto a veces no sale | se pregunta `pulso('saltar')` dos veces por paso | busca `pulso(` repetido | pregúntalo una vez y guarda la respuesta |
| La cámara se mete en una casa | la cámara no conoce los muros | párate de espaldas a la casa | menos `distance`, techo abierto o más espacio |
| Tiembla al caminar | se dibuja la posición del paso sin mezclar | se nota más en pantallas rápidas | mezcla `antes` y `quien` con `alfa`, como en `nivel.js` |

## Reglas y rivales

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| No se gana aunque cumplí la meta | la condición mira un número que no se actualiza | agrega ese número a `estado()` | corrige el conteo, no la condición |
| Un aviso nunca sale | el evento se leyó un paso tarde | los eventos se borran en el siguiente `paso` | léelo justo después de llamar a `paso` |
| Gana o pierde dos veces | la partida sigue corriendo después del final | `resultado` cambia tras fijarse | `if (r.resultado) return;` al inicio de `paso` |
| Al reiniciar, algo ya estaba hecho | un dato vive fuera de `crearNivel` | `reiniciar(1)` dos veces y compara | muévelo adentro o reinícialo |
| El rival gira en su lugar | la meta está pegada a él o dentro de un muro | mira `estado` y su posición | `mover` con `empujar`; dale rutas con `crearCaminos` |
| El rival no me ve | ángulo o distancia de vista | ponte de frente a 5 m | sube `ve` o `angulo`; revisa `tapado` |
| Pega sin avisar | `aviso` muy corto o sin señal | cuenta cuadros entre señal y golpe | alarga `aviso` y haz visible el momento |
| La misma semilla da otra partida | `Math.random()`, `Date` o reglas en `cuadro` | búscalos en `juego/` | `random(semilla)` y todo lo que decide, en `paso` |

## Lento o cada vez más lento

Mide primero: `node "…/probar-juego/scripts/medir.mjs" --juego juego --capas`.

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| Cada reinicio va peor (memoria que crece) | la partida no libera lo que crea | `__juego.info()` antes y después de diez `reiniciar` | `desmontar(cosa)` para lo propio; un material compartido no se destruye |
| Se degrada sin reiniciar | se crean objetos mientras juegas | `geometrias` sube al disparar o caminar | fila que se reutiliza (receta de disparos) |
| Lento desde el inicio | muchas órdenes de dibujo | `info().llamadas` | copias con `sembrar`, piezas juntas con `fundir` |
| Lento solo al mirar hacia un lado | demasiados triángulos ahí | `info().triangulos` mirando a cada lado | menos lados en lo lejano; menos `alcance` de pasto |
| Celular lento | demasiados píxeles, sombra y pasto | `info().nivel`, `ancho` y `alto`; apaga capas | baja pasto, partículas y capas de costo medio. El motor ya baja la nitidez solo: dale unos segundos |
| Tirones aislados | algo pesado se hace a media partida | ¿siempre en el mismo lugar? | créalo antes, en `crearLugar` |
| Lento en la prueba automática y bien en tu pantalla | la prueba corrió sin tarjeta gráfica | `medir.mjs` lo avisa | no optimices por ese número |

## Sonido

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| No suena nada antes del primer clic | el navegador lo bloquea hasta que la persona toca algo | haz clic en «Jugar» | es normal: `sonido.iniciar()` va en ese botón, no al cargar |
| No suena nunca | `iniciar()` no se llama desde un toque, o el volumen es 0 | `sonido.listo`; revisa Ajustes | llámalo en el botón |
| No suena en iPhone | modo silencio del teléfono | prueba con audífonos | avisa a la persona; no todo juego necesita sonido |
| Un efecto suena cien veces | se llama en cada paso | cuenta llamadas en un segundo | dispáralo con el evento, no con el estado |
| Truena o satura | muchos sonidos a la vez | baja efectos a la mitad | menos `nivel`; no repitas el mismo efecto antes de 80 ms |
| La música no para al perder | falta `pararMusica()` | pierde y escucha | llámala al entrar a «fin» |

## Controles y pantallas

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| Las teclas no hacen nada | el juego no está en «jugando» o el foco está en otra parte | `__juego.estado().pantalla`; haz clic en el juego | `entrada.activa` y `lienzo.focus()` al empezar |
| Adelante va hacia otro lado | la palanca no se giró con la cámara | mira de lado y avanza | usa `nivel.camara` como en `nivel.js` |
| Un botón del celular no responde | otra capa invisible está encima | `document.elementFromPoint(x, y)` | `pointer-events: none` en la capa que solo muestra |
| Se sigue moviendo solo | se perdió el aviso de soltar la tecla | cambia de pestaña y regresa | `entrada.soltarTodo()` al pausar |
| No guarda la marca | ventana privada o sitio sin permiso | `guardado.firme` | avísalo; el juego debe seguir igual |
| Perdió lo guardado tras un cambio | subió la versión de `crearGuardado` | compara el número | es lo esperado; súbela solo si cambió la forma del dato |

## three.js y sus archivos

El juego de arranque fija **three.js 0.187.0** en el mapa de importación de `index.html`. Consultado en jsDelivr el
2026-12-25.

| Síntoma | Causa probable | Cómo comprobar | Arreglo |
|---|---|---|---|
| 404 en `three.module.min.js` | el paquete 0.187.0 no trae ese archivo; jsDelivr lo genera por su cuenta, otros sitios y `node_modules` no | mira el nombre en «Red» | usa `build/three.module.js` |
| 404 en `three.core.js` | se copió solo `three.module.js` | `three.module.js` importa `three.core.js` | copia los dos juntos, o usa `empacar.mjs` |
| 404 en `three.min.js` | es el archivo de las versiones viejas | un ejemplo antiguo con `<script src>` | usa `import * as THREE from 'three'` |
| Aviso de «Multiple instances» y cosas que no se reconocen entre sí | dos copias de three.js cargadas | busca dos direcciones de three en «Red» | todo entra por `'three'` y `'three/addons/…'` |
| «is not a constructor» o «is not exported» | ejemplo de otra versión | busca el nombre en la versión 0.187.0 | adapta el ejemplo; no cambies de versión a media construcción |
| Un material se ve roto tras editar GLSL | error en el trozo agregado | consola: «THREE.WebGLProgram» y el renglón | deshaz y agrega una línea a la vez |

## Pasa solo a veces

1. Pregunta qué hacía, en qué aparato y cuánto llevaba jugando.
2. Prueba treinta semillas con los mismos controles y anota en cuáles pasa:
   ```js
   for (let s = 1; s <= 30; s++) { __juego.reiniciar(s); __juego.entrada({ y: 1 }); const e = __juego.avanzar(5, false); if (e.y < -5) console.log(s, e); }
   ```
3. Con la semilla que falla ya es repetible: vuelve al paso 2 de la skill.
4. Si con el puente nunca pasa y en la pantalla sí, sospecha de reglas metidas en `cuadro` o de la cámara.
