# El motor: qué hay en `juego/motor/`

Son archivos de JavaScript que ya vienen en la carpeta del juego. Si esta guía y el código no coinciden, manda el
código. Se escribió leyendo y corriendo los módulos con three.js 0.187.0 (2026-12-25).

## Contenido
1. [Cómo se arma un juego](#cómo-se-arma-un-juego)
2. [Tres trampas que cuestan tiempo](#tres-trampas-que-cuestan-tiempo)
3. [mate.js](#matejs) · 4. [mundo.js](#mundojs) · 5. [terreno.js](#terrenojs) · 6. [agua.js](#aguajs) · [acabados.js](#acabadosjs) ·
7. [clima.js](#climajs) · 8. [particulas.js](#particulasjs) · 9. [modelar.js](#modelarjs) ·
10. [personaje.js](#personajejs) · 11. [choques.js](#choquesjs) · 12. [rivales.js](#rivalesjs) ·
13. [camara.js](#camarajs) · 14. [entrada.js](#entradajs) · 15. [sonido.js](#sonidojs) ·
16. [pantallas.js](#pantallasjs) · 17. [guardado.js](#guardadojs)
18. [El puente de prueba](#el-puente-de-prueba)

## Cómo se arma un juego

| Archivo | Qué lleva |
|---|---|
| `index.html` | las pantallas (`<section data-pantalla="…">`) y la versión de three.js |
| `juego.js` | une todo: pantallas, reloj, cámara, sonido, ajustes |
| `nivel.js` | el lugar y las reglas |
| `parametros.js` | los números que se ajustan jugando |

`nivel.js` exporta tres cosas, y `juego.js` no sabe qué hay dentro:

- `altura(x, z)`: metros de suelo en ese punto.
- `crearLugar(mundo)`: lo que no cambia entre partidas. Se crea **una vez**.
- `crearNivel(mundo, lugar, opciones)`: una partida. Devuelve `paso(h, e)`, `cuadro(dt, alfa)`, `estado()`,
  `desmontar()`, `quien` (con `x, y, z, rumbo, vx, vz`), `resultado` (`null`, `'gana'` o `'pierde'`) y `camara` (hacia
  dónde mira la cámara; la escribe `juego.js`). El `juego.js` de arranque también lee `tiempo` y `prendidas()` para el
  marcador: si tu juego no los usa, cambia esas líneas de `juego.js`.

`paso` corre 120 veces por segundo y mueve el juego. `cuadro` corre cuando la pantalla dibuja. Unidades: metros,
segundos, Y arriba. Rumbo 0 mira a +z y avanzar es `x += sin(rumbo)`, `z += cos(rumbo)`; girar a la derecha **resta**.

## Tres trampas que cuestan tiempo

1. **Los eventos duran un paso.** `quien.evento`, `rival.evento` y `oleadas.evento` se borran al siguiente `paso`. Léelos
   justo después de llamarlo. Para saber si un rival murió usa `rival.vivo`, no `evento`.
2. **`lugar.muros` es una sola lista para todas las partidas.** Si una partida mete una puerta, `desmontar()` la saca.
3. **`crearClima`, `crearAgua`, `crearPasto` y `crearEntrada` no tienen `desmontar`.** Van en `crearLugar` o en
   `juego.js`, nunca dentro de `crearNivel`: cada reinicio sumaría otra copia. Entre partidas usa `reiniciar()`.

## mate.js

Cuentas cortas; ninguna usa la hora ni `Math.random()`.

| Función | Para qué |
|---|---|
| `clamp(x, a = 0, b = 1)` · `lerp(a, b, t)` · `smooth(a, b, x)` | limitar, mezclar, pasar suave de 0 a 1 |
| `damp(a, b, rapidez, dt)` | acercar `a` a `b` igual a cualquier velocidad de cuadros |
| `angle(a)` | el camino corto entre dos ángulos |
| `hash(x, y)` · `noise(x, y)` · `fbm(x, y, vueltas = 4)` | azar fijo por punto; ruido para colinas y manchas |
| `random(semilla)` | devuelve una función que da números de 0 a 1, siempre los mismos |
| `new Resorte(x, w)` | `.to(meta, dt)` llega sin rebotar; `.set(x)` lo pone de golpe |

```js
import { damp, random } from './motor/mate.js';
const azar = random(7), giro = azar() * 6.28;
velocidad = damp(velocidad, 9, .6, h);
```

## mundo.js

`crearMundo(lienzo, { palette, far })`: cielo, luz, sombra, imagen final y reloj. `palette` es un nombre de `PALETAS`
(`atardecer`, `mediodia`, `amanecer`, `noche`, `nublado`, `tormenta`) o un objeto con la misma forma.

- `mundo.material(material, opciones)`: por aquí pasa todo material. Agrega la niebla y la luz del cielo. Con
  `{ shaded: true }` usa el color por vértice de `modelar.js`. Acepta trozos de GLSL (el lenguaje de la tarjeta
  gráfica): `vars`, `pars`, `vertex`, `color`, `rough`, `normal`, `light` y `uniforms`.
- `mundo.capas`: `agregar(id, { nombre, donde, debeVerse, costo, activa, alCambiar })`, `poner(id, si)`, `activa(id)`,
  `plana(si)`, `estado()`. Ya trae niebla, sombras, nubes, resplandor, rayos, color, nitidez, viñeta y grano.
- `mundo.mezclarPaletas(a, b, t)`: cambia de hora sin corte. La dirección del sol no cambia.
- `mundo.textura(url)`: carga una imagen; `await mundo.lista()` espera a todas.
- `mundo.sombraEn(p)`: centra la sombra; alcanza 40 m a cada lado.
- `mundo.imagen`: exposición, resplandor y demás. `mundo.scene`, `camera`, `renderer`, `uniforms.uTime`, `sunDir`.
- `mundo.correr({ semilla, entrada, hz, paso, cuadro, estado, reiniciar })`: arranca el reloj. Se llama una vez.
- `desmontar(cosa)`: la quita de la escena y libera formas, materiales y texturas. No la uses con algo que comparte
  material con otros objetos vivos: libera solo su `geometry` y quítalo de la escena.

```js
const mat = mundo.material(new THREE.MeshStandardMaterial({ color: '#c96b3c', roughness: .7 }));
mundo.capas.agregar('luciernagas', { nombre: 'Luciérnagas', donde: 'entre los árboles', debeVerse: 'puntos tibios que se mueven', alCambiar: si => { malla.visible = si; } });
```

En el navegador, la tecla 0 apaga todas las capas y del 1 al 9 cambian una. Con `?final` en la dirección se quitan.

## terreno.js

- `crearTerreno(mundo, { altura, mat, size, leaf, cells, detail })`: tierra hasta el horizonte. `size` es el lado del
  cuadro grande en metros. Devuelve `update(x, z, ms)` (en cada cuadro), `busy`, `normal(x, z)`, `lit(x, z)`, `group`.
- `materialSuelo(mundo, { base, shade, pasto, pastoDesde, roca, rocaPendiente, mar, ripples, glint, … })`: colores en
  luz lineal `[r, g, b]`; pasto en lo plano desde `pastoDesde` metros, roca en lo empinado, orilla mojada en `mar`.
- `crearHuellas(mundo, { size, px, length, lines })`: rastros hundidos. Pasa el resultado a `materialSuelo` como
  `marks`, agrega con `add(linea, x, z, dx, dz, on, ancho, hondo)` y llama `update(x, z)`; `clear()` las borra.

```js
export const altura = (x, z) => 2 + fbm(x * .03, z * .03, 4) * 6;
const suelo = crearTerreno(mundo, { altura, mat: materialSuelo(mundo, { pasto: [.13, .23, .07], pastoDesde: 3 }), size: 2048 });
```

El suelo guarda su sombra al crearse. Si `altura` cambia a media partida, no se redibuja solo.

## agua.js

- `crearAgua(mundo, { nivel, viento, fuerza, color, hondo, espuma, claridad, suelo: { altura, centro, ancho } })`.
  Con `suelo`, aclara y hace espuma en la orilla dentro de `ancho` metros.
- `agua.altura(x, z)` es la ola que se dibuja. `agua.normal(x, z)`, `agua.fuerza` (0 plano, 1 mar abierto, 2 tormenta),
  `agua.lluvia`, `agua.paso(h)`, `agua.cuadro(mundo.camera)`, `agua.reiniciar()`.
- `crearFlotador(agua, { largo, ancho, hundido, pesado })`: `poner(x, z)` y
  `paso(x, z, rumbo, h)` → `{ y, cabeceo, balanceo, golpe }`.

```js
const agua = crearAgua(mundo, { fuerza: .8, suelo: { altura, ancho: 260 } }), flota = crearFlotador(agua, { largo: 5 });
const f = flota.paso(x, z, rumbo, h); // en paso, después de agua.paso(h)
```

Apagar la capa «olas» también aplana el mar para el barco: dibujo y flotación usan la misma ola.

## acabados.js

Lo que hace que una superficie parezca de verdad. Las texturas se calculan al abrir; no se descarga nada. Cada acabado
corresponde a palabras de `palabras-exactas` y trae su interruptor.

- `materialRoca(mundo)`: piedra con estratos, grietas y franja de marea, sin estirarse en paredes. Capa `piedra`.
- `materialCosta(mundo, { playa: [x, z, radio], arena, matorral, seco, desde })`: lo mismo para `crearTerreno`; pone
  arena solo dentro de `playa` y matorral en lo plano arriba de `desde` metros.
- `materialGastado(mundo, { desgaste, tablas, linea, escala })`: pintura levantada, óxido y tablones sobre los colores de
  `pintar()`. `linea` es la altura de la mugre del agua; un color casi negro se vuelve vidrio. Capa `gastado`.
- `penasco({ semilla, tam, alto, detalle })`: roca de mar con cortes y repisas. Usa dos o tres semillas, no una copiada.
- `texturaRoca()` y `texturaMar()`: las hojas repetibles que usan los demás; sirven para un material propio.
- `crearEstelaMar(mundo)`: pásala a `crearAgua(mundo, { estela })` y llama `estela.cuadro(x, z, rumbo, fuerza, t)`.

```js
import { crearEstelaMar, materialRoca, penasco } from './motor/acabados.js';
const estela = crearEstelaMar(mundo), agua = crearAgua(mundo, { estela });
mundo.scene.add(new THREE.Mesh(penasco({ semilla: 7, tam: 5 }), materialRoca(mundo)));
```

## clima.js

`crearClima(mundo, { agua, inicial, climas, semilla, menosDestellos, gotas, alTrueno })`. Estados en `CLIMAS`: `calma`,
`viento`, `lluvia`, `tormenta`; cada uno trae `paleta`, `viento`, `lluvia`, `olas` y `rayos`.

- `ir('tormenta', 20)`: tarda 20 segundos en cambiar. `ahora` tiene los números del momento; `nombre`, `cambiando`.
- `paso(h, centro)` y `cuadro(dt)` van los dos. `reiniciar('calma', semilla)` al empezar otra partida.
- `alTrueno(retraso, cercania)`: conéctalo a `sonido.trueno`. `menosDestellos` baja la luz del relámpago.

```js
const clima = crearClima(mundo, { agua, alTrueno: (r, c) => sonido.trueno(r, c) });
clima.ir('tormenta', 15); viento = clima.ahora.viento;
```

Viento, lluvia, olas y rayos cambian en `clima.paso(h)`: el barco flota igual en una compu lenta que en una rápida, y
puedes usar `clima.ahora` en las reglas. `clima.cuadro(dt)` solo mezcla colores y dibuja. Llama a las dos.

## particulas.js

- `crearParticulas(mundo, { max, color, drag, gravity, wind, opacity, blur })`: `emit(x, y, z, vx, vy, vz, tamaño, dura)`
  lanza una; `update()` una vez por cuadro. `drag` debe ser mayor que 0 (divide entre él). Reutiliza las viejas.
- `crearEstela(mundo, { width, color, length, lift })`: `add(x, z, dx, dz, on, altura)` cada medio metro.

```js
const polvo = crearParticulas(mundo, { color: [.8, .7, .55], opacity: .5 });
if (quien.evento === 'cae') for (let i = 0; i < 12; i++) polvo.emit(quien.x, quien.y + .1, quien.z, Math.sin(i) * 2, 1, Math.cos(i) * 2, .4, .7);
polvo.update(); // en cuadro
```

Se crean en `crearLugar`, o se quitan con `desmontar(polvo.mesh)`.

## modelar.js

Formas con color por vértice; todas usan `materialPintado(mundo, { aspereza, viento })`.

| Función | Qué hace |
|---|---|
| `caja(x, y, z, color)` · `cilindro(r0, r1, alto, color)` · `torno(perfil, color)` · `tubo(puntos, r0, r1, color)` | piezas; `r0` es el radio de abajo; `torno` gira un perfil `[[radio, altura], …]` |
| `roca` · `arbol` · `pino` · `palmera` (`{ semilla, alto, … }`) | naturaleza ya hecha |
| `pintar(geo, color, { sombra, variar })` · `suavizar(geo)` · `mover(geo, x, y, z, rx, ry, rz)` · `fundir([…])` | preparar y juntar piezas en una sola |
| `repartir({ cuantos, radio, centro, acepta, separa, semilla, altura })` | lugares con semilla: `[{ x, y, z, giro, tam }]` |
| `sembrar(mundo, geo, material, lugares)` | muchas copias en una sola orden de dibujo |
| `crearPasto(mundo, { altura, acepta, color, punta, alcance })` | pasto solo cerca del jugador; `cuadro(x, z)` |

```js
const poste = fundir([cilindro(.2, .15, 2, '#6d5844'), mover(caja(1, .1, .1, '#6d5844'), 0, .9, 0)]);
sembrar(mundo, poste, materialPintado(mundo), repartir({ cuantos: 12, radio: 30, separa: 4, semilla: 5, altura }));
```

`repartir` puede devolver menos de los que pediste si no encuentra lugar: revisa `length` cuando de eso dependa ganar.

## personaje.js

`crearPersonaje(mundo, { alto, piel, ropa, pantalon, cabeza, ancho })`: muñeco de piezas. Tú mueves `raiz.position` y
`raiz.rotation.y`; `cuadro(dt, { velocidad, aire, subiendo })` anima. `golpear()`, `aterrizar(fuerza)`, `desmontar()`.

`compactar(personaje, material)` junta todas las piezas en una malla con huesos y se anima igual: úsalo con más de cinco
muñecos a la vez. El material es un `materialPintado(mundo)` compartido; cuelga sombreros o espadas **antes**.

Las partes `cuerpo`, `torso`, `cuello`, `brazo` y `pierna` se pueden usar para colgar un sombrero o una linterna.

## choques.js

Sin biblioteca de física: alcanza para correr, saltar, navegar y disparar. Torres que se caen o autos con suspensión
piden otra cosa.

- `crearCaminante({ altura, muros, ajustes })`: `poner(x, z, rumbo)` y `paso(h, dx, dz, { saltar, sostiene, factor })`.
  Deja `x, y, z, vx, vy, vz, rumbo, enSuelo, golpe` y `evento` (`'salto'`, `'cae'` o `null`). `quien.A` se cambia en
  vivo; los valores de fábrica están en `MOVIMIENTO`.
- Muros: `{ x, z, r }` redondo o `{ x, z, ax, az, giro }` caja (`ax` y `az` son **mitades**). Sin `alto` son infinitos;
  con `alto` (y `y` de base) se puede pisar encima.
- `empujar(x, z, y, radio, muros)` → `[x, z]` fuera de los muros. `pisoEn(x, z, y, altura, muros)` → el piso más alto.

```js
const quien = crearCaminante({ altura, muros: [{ x: 4, z: 0, ax: 1, az: 1, y: 0, alto: .8 }], ajustes: { velocidad: 7 } });
quien.poner(0, 0); quien.paso(h, 0, 1, { saltar: e.pulso('saltar'), sostiene: e.usando('saltar') });
```

## rivales.js

- `crearRival({ x, z, ajustes, semilla, camino })`: estados `quieto`, `alerta`, `persigue`, `ataca`, `regresa`.
  `paso(h, objetivo, { mover, tapado })` devuelve el daño de ese paso. `herir(n)`, `vida`, `vivo`, `estado`, `t`, `A`.
  Vive en el plano: su `y` es `altura(r.x, r.z)`. Los valores de fábrica están en `RIVAL`.
- `separar(rivales, radio)`: que no se encimen.
- `crearCaminos({ libre, centro, ancho, cuadro })`: `camino([x, z], [x, z])` → puntos o `null`; `rehacer()` si algo se
  abrió o se cerró.
- `crearOleadas(lista, { crear, descanso, cada })`: `paso(h)`, `numero`, `vivos`, `estado`, `evento` (`empieza`,
  `descansa`, `gana`).

```js
const r = crearRival({ x: 8, z: 3, semilla: 2, ajustes: { velocidad: 2.8 } });
vida -= r.paso(h, quien, { mover: (x, z) => empujar(x, z, altura(x, z), .4, lugar.muros) });
```

## camara.js

`crearCamara(mundo, altura, { menosMovimiento, estorbos })`: `cortar(p, rumbo)` la pone de golpe; `seguir(p, rumbo, opciones, dt)`
en `cuadro`; `sacudir(0 a 1)`. Opciones: `distance`, `up`, `ahead`, `view` (apertura en grados), `lean`, `look`, `aside`,
`raise`. No entra al suelo y se acerca si algo de `estorbos` tapa a quien juega: son bolas `{ x, y, z, r }`, una por copa de
árbol o varias para cubrir una casa. Los `muros` de los choques **no** cuentan solos: agrega también su bola.

## entrada.js

El juego pregunta por acciones, no por teclas. `crearEntrada(lienzo, { teclas, botones, palanca, mirar })`; las de
fábrica están en `TECLAS`: `izquierda`, `derecha`, `adelante`, `atras`, `saltar`, `usar`, `correr`, `pausa`.

- `leer()` una vez por paso: da `x`, `y` (-1 a 1), `miraX`, `miraY`.
- `usando('correr')`: mientras se sostiene. `pulso('saltar')`: una vez por pulsación, y se gasta al preguntarlo.
- `teclas: { gritar: ['KeyG'] }` agrega una acción o cambia una; `botones: [{ accion, texto }]` crea los del celular.
- El mando solo conoce `saltar`, `usar`, `correr` y `pausa`: si quieres disparar con mando, usa `usar`.
- `simular(a)`, `soltarTodo()`, `cambiarTecla(accion, code)`, `activa`, `con` (`teclado`, `mando` o `dedo`).

La palanca es relativa a la cámara. Con `a = nivel.camara`: `dx = sin(a)·y − cos(a)·x`, `dz = cos(a)·y + sin(a)·x`.

## sonido.js

Sin archivos. Nada suena antes del primer clic: `iniciar()` se llama desde un botón.

- `golpe(fuerza, { tono, dura, retraso })`, `nota(frecuencia, { nivel, dura, tipo, retraso, brillo, hasta })`,
  `soplo(fuerza, { de, a, dura, q, retraso })` (ráfaga, espada), `trueno(retraso, cercania)`.
- `capa(nombre, { tipo, q, ritmo })` crea un ruido continuo y `zumbido(nombre, { onda, voces, brillo })` uno con tono,
  como un motor; `ajustar(nombre, nivel, frecuencia)` lo mueve cada cuadro.
- `musica({ tono, modo, pulso, acordes, melodia, bajo, ritmo, semilla, peligro })` y `pararMusica(segundos)`. Con
  `peligro: true`, `peligro(0 a 1)` sube una capa de percusión. Modos: `mayor`,
  `menor`, `dorico`, `frigio`, `lidio`. `componer(…)` da el bucle como dato, por si lo quieres guardar.
- `volumen('musica' | 'ambiente' | 'efectos', 0 a 1)`, `silencio(si)`, `listo`.

```js
const sonido = crearSonido(ajustes); sonido.capa('viento', { tipo: 'bandpass', q: .6 });
sonido.ajustar('viento', .1 + rapidez * .02, 300 + rapidez * 40);
```

## pantallas.js

`crearPantallas({ inicial, alCambiar(ahora, antes) })`: `ir('pausa')`, `volver()`, `es('fin')`, `actual`, `jugando`. Un
botón `data-ir="jugando"` cambia de pantalla sin código. `ir` a una pantalla que no está en el HTML da error.
`crearAviso(elemento)` devuelve `avisar(texto, segundos)`; también lo leen los lectores de pantalla.

## guardado.js

`crearGuardado(clave, version)`: `guardar(k, dato)`, `cargar(k, siNoHay)`, `borrar(k)`, `firme` (falso si el navegador
no deja guardar: el juego sigue en memoria). Si cambias la forma de lo guardado, sube `version`: lo viejo se ignora en
vez de romper.

## El puente de prueba

`globalThis.__juego` deja jugar desde un script o la consola del navegador:

```js
__juego.detener();                 // para el reloj real
__juego.reiniciar(4);              // otra partida con esa semilla
__juego.entrada({ y: 1, saltar: true }); // sostiene la palanca y salta; null suelta
__juego.avanzar(2);                // dos segundos exactos de juego, y devuelve estado()
__juego.info();                    // llamadas, triángulos, geometrías, texturas
```

`estado()` siempre trae `pasos`, `pantalla` y `resultado`. Agrega ahí lo que quieras comprobar (llaves, vida, oleada):
si no está en `estado()`, ninguna prueba lo ve. `entrada()` no simula el ratón: para girar en primera persona usa
acciones con tecla.
