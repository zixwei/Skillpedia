# Recetas de código

Módulos cortos que ya se corrieron dentro del juego de arranque (Chrome, three.js 0.187.0, 2026-12-25). Copia el bloque
a `juego/<nombre>.js`, enchúfalo donde dice y cambia los números jugando. Todos siguen la misma forma: `paso` en el
paso fijo, `cuadro` al dibujar y `desmontar` al terminar la partida.

## Contenido
1. [Monedas](#monedas)
2. [Puerta con llave](#puerta-con-llave)
3. [Disparar con una fila que se reutiliza](#disparar-con-una-fila-que-se-reutiliza)
4. [Jefe con tres etapas](#jefe-con-tres-etapas)
5. [Barco con agua y clima](#barco-con-agua-y-clima)
6. [Primera persona](#primera-persona)
7. [Cómo comprobar una receta](#cómo-comprobar-una-receta)

En «Dónde se enchufa», `r`, `quien`, `lugar`, `antes`, `muneco`, `avisar` y `sonido` son los que ya existen en
`crearNivel`.

## Monedas

```js
// monedas.js: cosas que se recogen al pasar. Todas en una sola orden de dibujo.
import * as THREE from 'three';
import { desmontar } from './motor/mundo.js';
import { cilindro, mover } from './motor/modelar.js';

export function crearMonedas(mundo, lugares, { radio = 1.1, material } = {}) {
  const geo = mover(cilindro(.38, .38, .09, '#f2b632', { sombra: 0 }), 0, 0, 0, Math.PI / 2);
  const mat = material ?? mundo.material(new THREE.MeshStandardMaterial({ roughness: .3, metalness: .6 }), { shaded: true });
  const malla = new THREE.InstancedMesh(geo, mat, lugares.length), M = new THREE.Object3D();
  malla.castShadow = true; malla.frustumCulled = false; mundo.scene.add(malla);
  const m = { puestas: lugares.map(l => ({ ...l, tomada: false })), tomadas: 0 };
  /** En el paso fijo. Devuelve cuántas se tomaron en este paso. */
  m.paso = q => { let n = 0; for (const c of m.puestas) if (!c.tomada && Math.hypot(c.x - q.x, c.z - q.z) < radio && Math.abs(c.y + .8 - q.y - .9) < 1.4) { c.tomada = true; n++; } m.tomadas += n; return n; };
  /** En cada cuadro: giran; la tomada se encoge a cero. */
  m.cuadro = () => { const t = mundo.uniforms.uTime.value; m.puestas.forEach((c, i) => { M.position.set(c.x, c.y + .8 + Math.sin(t * 2 + i) * .08, c.z); M.rotation.y = t * 2.4 + i; M.scale.setScalar(c.tomada ? 0 : 1); M.updateMatrix(); malla.setMatrixAt(i, M.matrix); }); malla.instanceMatrix.needsUpdate = true; };
  m.desmontar = () => desmontar(malla);
  return m;
}
```

**Dónde se enchufa** (`nivel.js`): créalas en `crearNivel`; lo demás, en su función.

```js
const monedas = crearMonedas(mundo, repartir({ cuantos: 12, radio: 28, separa: 5, semilla: semilla + 50, altura, acepta: (x, z) => altura(x, z) > 1.6 }));
// en paso, después de mover a quien:
if (monedas.paso(quien)) { sonido?.nota(880 * (1 + (monedas.tomadas % 5) * .06), { nivel: .12, dura: .5 }); avisar(`Monedas: ${monedas.tomadas}`); }
// en cuadro: monedas.cuadro();   en estado: monedas: monedas.tomadas   en desmontar: monedas.desmontar();
```

El tono sube un poco cada vez para que no canse. **Comprueba:** pasar encima suma uno y pasar otra vez no suma.

## Puerta con llave

```js
// puerta.js: una puerta que estorba de verdad hasta que traes la llave.
import * as THREE from 'three';
import { clamp } from './motor/mate.js';
import { desmontar } from './motor/mundo.js';
import { caja, fundir, materialPintado, mover } from './motor/modelar.js';

export function crearPuerta(mundo, { x, z, giro = 0, altura, muros, llave = 'llave' }) {
  const y = altura(x, z), raiz = new THREE.Group(), mat = materialPintado(mundo);
  const marco = new THREE.Mesh(fundir([-1, 1].map(l => mover(caja(.5, 3.4, .5, '#8b8578'), l * 1.35, 1.2, 0)).concat(mover(caja(3.2, .5, .6, '#8b8578'), 0, 3, 0))), mat);
  const hoja = new THREE.Mesh(mover(caja(2.2, 2.8, .18, '#7a4f2e'), 1.1, 1.35, 0), mat), bisagra = new THREE.Group();
  bisagra.position.x = -1.1; bisagra.add(hoja); raiz.add(marco, bisagra); raiz.position.set(x, y, z); raiz.rotation.y = giro;
  for (const o of [marco, hoja]) o.castShadow = o.receiveShadow = true;
  mundo.scene.add(raiz);
  const s = Math.sin(giro), c = Math.cos(giro), postes = [-1, 1].map(l => ({ x: x + c * 1.35 * l, z: z - s * 1.35 * l, r: .3 })), tranca = { x, z, ax: 1.1, az: .15, giro };
  muros.push(...postes, tranca);
  const quitar = m => { const i = muros.indexOf(m); if (i >= 0) muros.splice(i, 1); };
  const p = { abierta: false, evento: null, cerca: false };
  /** bolsa es un Set con lo que trae el jugador. Deja en p.evento 'abre', 'falta' o null. */
  p.paso = (q, bolsa) => { p.evento = null; const cerca = Math.hypot(q.x - x, q.z - z) < 1.9; if (!p.abierta && cerca) { if (bolsa.has(llave)) { p.abierta = true; quitar(tranca); p.evento = 'abre'; } else if (!p.cerca) p.evento = 'falta'; } p.cerca = cerca; };
  let abre = 0;
  p.cuadro = dt => { abre = clamp(abre + (p.abierta ? dt * 1.6 : 0)); bisagra.rotation.y = -1.75 * abre * abre * (3 - 2 * abre); };
  p.desmontar = () => { for (const m of [...postes, tranca]) quitar(m); desmontar(raiz); };
  return p;
}
```

**Dónde se enchufa:**

```js
const bolsa = new Set(), puerta = crearPuerta(mundo, { x: 0, z: 9, altura, muros: lugar.muros });
// en paso: cuando recoja la llave, bolsa.add('llave');
puerta.paso(quien, bolsa);
if (puerta.evento === 'abre') sonido?.golpe(.5, { tono: 180 });
if (puerta.evento === 'falta') avisar('Falta la llave');
// en cuadro: puerta.cuadro(dt);   en estado: puerta: puerta.abierta   en desmontar: puerta.desmontar();
```

La tranca vive en `lugar.muros`, que comparten todas las partidas: por eso `desmontar` la saca. Una puerta sola se
rodea; ponla entre dos muros. **Comprueba:** sin llave no cruza empujando cinco segundos; con llave, sí.

## Disparar con una fila que se reutiliza

```js
// disparos.js: una fila fija de proyectiles que se reutilizan. Nada se crea ni se borra mientras juegas.
import * as THREE from 'three';
import { clamp } from './motor/mate.js';
import { desmontar } from './motor/mundo.js';

export function crearDisparos(mundo, { cuantos = 32, rapidez = 26, vida = 1.4, cada = .22, dano = 1, color = '#7fe9ff' } = {}) {
  const malla = new THREE.InstancedMesh(new THREE.SphereGeometry(.13, 10, 8), mundo.material(new THREE.MeshStandardMaterial({ color: '#10242b', emissive: color, emissiveIntensity: 5 })), cuantos), M = new THREE.Matrix4();
  malla.frustumCulled = false; mundo.scene.add(malla);
  const fila = Array.from({ length: cuantos }, () => ({ x: 0, y: 0, z: 0, vx: 0, vz: 0, t: 0 })); let turno = 0, espera = 0;
  const d = { fila, aciertos: 0, activos: () => fila.filter(b => b.t > 0).length };
  /** Lanza uno si ya pasó el descanso. Si toda la fila está en el aire, reutiliza el más viejo. */
  d.lanzar = (x, y, z, rumbo) => { if (espera > 0) return false; const b = fila[turno]; turno = (turno + 1) % cuantos; espera = cada; Object.assign(b, { x, y, z, vx: Math.sin(rumbo) * rapidez, vz: Math.cos(rumbo) * rapidez, t: vida }); return true; };
  /** blancos: [{ x, z, r, vivo, herir(n) }]. Mide contra el tramo recorrido, no contra el punto: así no atraviesa. */
  d.paso = (h, blancos = [], tapa = null) => { espera = Math.max(0, espera - h); for (const b of fila) { if (b.t <= 0) continue; b.t -= h; const mx = b.vx * h, mz = b.vz * h, largo = mx * mx + mz * mz;
    for (const q of blancos) { if (!q.vivo) continue; const k = clamp(((q.x - b.x) * mx + (q.z - b.z) * mz) / largo); if (Math.hypot(b.x + mx * k - q.x, b.z + mz * k - q.z) < q.r) { q.herir(dano); d.aciertos++; b.t = 0; break; } }
    b.x += mx; b.z += mz; if (tapa?.(b.x, b.y, b.z)) b.t = 0; } };
  d.cuadro = () => { fila.forEach((b, i) => { const s = b.t > 0 ? 1 : 0; malla.setMatrixAt(i, M.makeScale(s, s, s).setPosition(b.x, b.y, b.z)); }); malla.instanceMatrix.needsUpdate = true; };
  d.desmontar = () => desmontar(malla);
  return d;
}
```

**Dónde se enchufa:** se usa la acción `usar` porque también existe en el mando. En `juego.js` agrega el botón del
celular: `botones: [{ accion: 'saltar', texto: 'Saltar' }, { accion: 'usar', texto: 'Tirar' }]`.

```js
const disparos = crearDisparos(mundo);
// en paso: el tiro sale hacia donde mira y muere al tocar el suelo
if (e.usando('usar') && disparos.lanzar(quien.x, quien.y + 1.1, quien.z, quien.rumbo)) muneco.golpear();
disparos.paso(h, blancos, (x, y, z) => altura(x, z) > y);
// en cuadro: disparos.cuadro();   en estado: tiros: disparos.activos()   en desmontar: disparos.desmontar();
```

Los tiros vuelan parejos, sin subir ni bajar. Un rival de `crearRival` sirve de blanco si le agregas `r: .6` (su radio).
**Comprueba:** sosteniendo el botón un minuto, `__juego.info().geometrias` no sube.

## Jefe con tres etapas

```js
// jefe.js: un rival grande con tres etapas según la vida que le queda. La conducta es la de motor/rivales.js.
import * as THREE from 'three';
import { desmontar } from './motor/mundo.js';
import { crearPersonaje } from './motor/personaje.js';
import { crearRival } from './motor/rivales.js';
import { empujar } from './motor/choques.js';

// Cada etapa avisa menos y descansa menos. Siempre queda un hueco para pegarle. Ajústalo con la persona jugando.
export const ETAPAS = [{ velocidad: 2.2, aviso: .9, descanso: 1.4 }, { velocidad: 3, aviso: .7, descanso: 1.1 }, { velocidad: 3.8, aviso: .55, descanso: .9 }];

export function crearJefe(mundo, { x, z, altura, muros, vida = 30, semilla = 1 }) {
  const r = crearRival({ x, z, semilla, ajustes: { ...ETAPAS[0], vida, ataca: 2.8, ve: 22, angulo: 3.2, suelta: 80, dano: 1 } }), cuerpo = crearPersonaje(mundo, { alto: 3.2, ropa: '#5b2a3c', pantalon: '#2a2230', piel: '#9c8f86', ancho: 1.5, cabeza: 1.1 });
  const aviso = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2), mundo.material(new THREE.MeshStandardMaterial({ color: '#2a0d08', emissive: '#ff5a2a', emissiveIntensity: 4, transparent: true, depthTest: false }))); aviso.renderOrder = 150; mundo.scene.add(aviso);
  const j = { rival: r, etapa: 0, evento: null, get vivo() { return r.vivo; }, get x() { return r.x; }, get z() { return r.z; }, r: 1, vida: () => Math.max(0, r.vida), herir: n => r.herir(n) };
  /** Devuelve el daño que le hizo al jugador en este paso. */
  j.paso = (h, jugador) => { j.evento = null; const dano = r.paso(h, jugador, { mover: (a, b) => empujar(a, b, altura(a, b), .9, muros) }); const e = Math.min(2, Math.floor((1 - r.vida / vida) * 3)); if (r.vivo && e > j.etapa) { j.etapa = e; Object.assign(r.A, ETAPAS[e]); j.evento = 'etapa'; } if (r.evento === 'golpe') { cuerpo.golpear(); j.evento = 'golpe'; } return dano; };
  let caida = 0;
  j.cuadro = dt => { const y = altura(r.x, r.z); caida += ((r.vivo ? 0 : 1) - caida) * (1 - Math.exp(-4 * dt)); cuerpo.raiz.position.set(r.x, y, r.z); cuerpo.raiz.rotation.set(-1.5 * caida, r.rumbo, 0, 'YXZ'); cuerpo.cuadro(dt, { velocidad: Math.hypot(r.vx, r.vz) });
    const k = r.vivo && r.estado === 'ataca' && r.t < r.A.aviso ? r.t / r.A.aviso : 0; aviso.visible = k > 0; aviso.scale.setScalar(Math.max(.01, k * r.A.ataca * 1.25)); aviso.position.set(r.x, y + .12, r.z); };
  j.desmontar = () => { cuerpo.desmontar(); desmontar(aviso); };
  return j;
}
```

**Dónde se enchufa:**

```js
const jefe = crearJefe(mundo, { x: 0, z: 22, altura, muros: lugar.muros, semilla }); let vida = 5;
// en paso:
disparos.paso(h, [jefe], (x, y, z) => altura(x, z) > y);
vida -= jefe.paso(h, quien);
if (jefe.evento === 'etapa') avisar('Se enojó');
if (!jefe.vivo) r.resultado = 'gana'; else if (vida <= 0) r.resultado = 'pierde';
// en cuadro: jefe.cuadro(dt);   en estado: jefe: jefe.vida(), etapa: jefe.etapa, vida   en desmontar: jefe.desmontar();
```

El aro crece mientras avisa: quien lo ve lleno todavía alcanza a salir. Si pones esta condición, quita la que ganaba
antes. **Comprueba:** pasa por las tres etapas, y quedarse quieto junto a él sí termina en derrota.

## Barco con agua y clima

```js
// barco.js: un bote que flota con la misma ola que se dibuja, tarda en frenar y encalla si toca fondo.
import * as THREE from 'three';
import { clamp, damp } from './motor/mate.js';
import { desmontar } from './motor/mundo.js';
import { crearFlotador } from './motor/agua.js';
import { caja, fundir, materialPintado, mover, pintar, tubo } from './motor/modelar.js';

export const BARCO = { rapidez: 9, atras: 2.5, empuje: .55, giro: .9, calado: .7, deriva: 1.1 }; // m/s, 1/s, rad/s y metros

function casco() { // una caja con muchos cortes: se afila hacia la proa (+z) y se cierra hacia la quilla
  const g = new THREE.BoxGeometry(2.2, 1.1, 6, 6, 3, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = clamp(p.getZ(i) / 3, -1, 1), h = (p.getY(i) + .55) / 1.1, punta = k > 0 ? 1 - .94 * k ** 2.2 : 1 - .15 * k * k; p.setX(i, p.getX(i) * punta * (.45 + .55 * h)); p.setY(i, p.getY(i) + (k > 0 ? k ** 3 * .55 : 0) * h); } g.computeVertexNormals(); return pintar(g, '#8c4a32', { sombra: .5 });
}
export function crearBarco(mundo, { agua, altura, ajustes = {} }) {
  const A = { ...BARCO, ...ajustes }, flota = crearFlotador(agua, { largo: 5.5, ancho: 2, hundido: .1, pesado: 1.3 }), mat = materialPintado(mundo), tela = materialPintado(mundo, { viento: .01 }), raiz = new THREE.Group(); raiz.rotation.order = 'YXZ';
  const vela = new THREE.PlaneGeometry(2.6, 3.2, 8, 8), pv = vela.attributes.position; for (let i = 0; i < pv.count; i++) pv.setZ(i, .5 * Math.cos(pv.getX(i) / 1.3 * 1.57) * Math.cos(pv.getY(i) / 1.6 * 1.2)); vela.computeVertexNormals();
  const madera = new THREE.Mesh(fundir([casco(), mover(caja(1.7, .1, 4, '#b98a5a'), 0, .62, -.6), tubo([[0, .3, .5], [0, 2.5, .5], [0, 4.7, .5]], .09, .05, '#6b4a30'), mover(caja(2.8, .09, .09, '#6b4a30'), 0, 4.4, .55)]), mat), trapo = new THREE.Mesh(mover(pintar(vela, '#efe6d2', { sombra: .15 }), 0, 2.75, .6), tela);
  for (const o of [madera, trapo]) { o.castShadow = true; raiz.add(o); } madera.receiveShadow = true; /* la tela delgada se raya con su propia sombra */ mundo.scene.add(raiz);
  const b = { x: 0, y: 0, z: 0, rumbo: 0, v: 0, vx: 0, vz: 0, encallado: false, evento: null, raiz }; let timon = 0, f = { y: 0, cabeceo: 0, balanceo: 0 };
  b.poner = (x, z, rumbo = 0) => { Object.assign(b, { x, z, rumbo, v: 0, vx: 0, vz: 0, encallado: false }); timon = 0; flota.poner(x, z); b.y = f.y = agua.altura(x, z); };
  /** viento: [x, z] de 0 a 1; empuja de lado. Deja en b.evento 'golpe' (cae de una ola), 'encalla' o null. */
  b.paso = (h, e, viento = [0, 0]) => { b.evento = null; timon = damp(timon, e.x, 3, h); b.v = damp(b.v, e.y > 0 ? e.y * A.rapidez : e.y * A.atras, A.empuje, h); b.rumbo -= timon * A.giro * clamp(Math.abs(b.v) / 3, .15, 1) * h;
    const s = Math.sin(b.rumbo), c = Math.cos(b.rumbo); b.vx = s * b.v + viento[0] * A.deriva; b.vz = c * b.v + viento[1] * A.deriva; const nx = b.x + b.vx * h, nz = b.z + b.vz * h, lado = Math.sign(b.v) || 1, toca = altura(nx + s * 2.4 * lado, nz + c * 2.4 * lado) > agua.nivel - A.calado;
    if (toca) { if (!b.encallado) b.evento = 'encalla'; b.v *= -.25; } else { b.x = nx; b.z = nz; } b.encallado = toca;
    f = flota.paso(b.x, b.z, b.rumbo, h); b.y = f.y; if (f.golpe > .1) b.evento ??= 'golpe'; };
  b.cuadro = () => { raiz.position.set(b.x, b.y, b.z); raiz.rotation.set(f.cabeceo, b.rumbo, f.balanceo - timon * .12 * clamp(b.v / A.rapidez)); };
  b.desmontar = () => desmontar(raiz);
  return b;
}
```

**Dónde se enchufa:** el barco reemplaza a `quien`. El clima se crea una vez, en `crearLugar`, y se guarda en `lugar`:

```js
const clima = crearClima(mundo, { agua, inicial: 'calma', alTrueno: (retraso, cercania) => lugar.sonido?.trueno(retraso, cercania) });
const lugar = { suelo, agua, clima, sonido: null, pasto, pintado, muros }; return lugar;
```

```js
// crearNivel
const { agua, clima } = lugar; lugar.sonido = sonido; clima.reiniciar('calma'); agua.reiniciar();
const barco = crearBarco(mundo, { agua, altura }); barco.poner(0, -95, 0); // en agua honda
// r.quien = barco;   en paso, en este orden:
agua.paso(h); clima.paso(h, barco);
barco.paso(h, e, [clima.ahora.viento * .6, clima.ahora.viento * .8]);
if (barco.evento === 'golpe') sonido?.golpe(.5, { tono: 160, dura: .6 });
if (barco.evento === 'encalla') avisar('Tocaste fondo');
// en cuadro: clima.cuadro(dt); barco.cuadro();   en desmontar: barco.desmontar();
```

`clima.ir('tormenta', 12)` la trae en doce segundos. En `parametros.js` aleja la cámara:
`camara: { distance: 13, up: 5, ahead: 6, view: 60 }`. **Comprueba:** contra la isla se detiene y con reversa sale; al
apagar la capa «olas», mar y barco se aplanan juntos.

## Primera persona

```js
// mirada.js: primera persona. La cámara va en los ojos; el ratón, el dedo, el mando o dos teclas la giran.
import { clamp } from './motor/mate.js';

export function crearMirada(mundo, { alto = 1.55, sensible = .0024, giro = 2.2, apertura = 74 } = {}) {
  const c = mundo.camera, m = { rumbo: 0, cabeza: 0 };
  c.rotation.order = 'YXZ'; c.fov = apertura; c.updateProjectionMatrix();
  m.poner = rumbo => { m.rumbo = rumbo; m.cabeza = 0; };
  /** En el paso fijo, antes de mover al personaje. */
  m.paso = (h, e) => { const lado = (e.usando('girarDer') ? 1 : 0) - (e.usando('girarIzq') ? 1 : 0); m.rumbo -= e.miraX * sensible + lado * giro * h; m.cabeza = clamp(m.cabeza - e.miraY * sensible, -1.35, 1.35); };
  m.cuadro = p => { c.position.set(p.x, p.y + alto, p.z); c.rotation.set(m.cabeza, m.rumbo + Math.PI, 0); };
  return m;
}
```

**Dónde se enchufa** (`juego.js`):

```js
// 1. la entrada: mirar con ratón o dedo, y dos teclas para quien no usa ratón
const entrada = crearEntrada(lienzo, { mirar: true, teclas: { girarIzq: ['KeyQ'], girarDer: ['KeyE'], usar: ['KeyF', 'Enter'] }, botones: [{ accion: 'saltar', texto: 'Saltar' }] });
const mirada = crearMirada(mundo);
// 2. en empezar(), en vez de camara.cortar(…):
nivel.ocultar(); mirada.poner(.4);
// 3. en paso, antes de nivel.paso(h, e):
mirada.paso(h, e); nivel.camara = mirada.rumbo;
// 4. en cuadro, en vez de camara.seguir(…); borra también la línea que mueve «giro»:
mirada.cuadro(nivel.ojos);
// 5. el ratón se captura con un clic; al soltarlo (Escape), pausa
lienzo.addEventListener('click', () => { if (pantallas.jugando) lienzo.requestPointerLock?.()?.catch?.(() => {}); });
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && pantallas.jugando) pantallas.ir('pausa'); });
```

En `nivel.js`, dentro de `crearNivel`, y en `cuadro` con la posición ya mezclada:

```js
r.ojos = { x: 0, y: altura(0, 0), z: 0 }; r.ocultar = () => { muneco.raiz.visible = false; };
// en cuadro: Object.assign(r.ojos, { x: k('x'), y: k('y'), z: k('z') });
```

Quita del ajuste «menosMovimiento» las llamadas a la cámara vieja. Si la página no deja capturar el ratón, se gira
arrastrando. Una apertura de 74 grados es un arranque; si alguien se marea, baja `sensible` y pruébalo con las teclas.
**Comprueba:** adelante siempre camina hacia donde se mira, y con `girarDer` la vista va a la derecha.

## Cómo comprobar una receta

Abre el juego y, en la consola del navegador o en un guion de prueba:

```js
__juego.detener(); __juego.reiniciar(4); __juego.entrada({ y: 1 }); __juego.avanzar(3);
```

Mira tres cosas: que `estado()` cambió como esperabas, que la misma semilla da lo mismo dos veces y que diez
`reiniciar` seguidos no hacen subir `info().geometrias`. Una forma se cuenta la primera vez que se ve, así que un número
que sube uno o dos y se queda quieto no es una fuga.
