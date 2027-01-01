<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Godot por terminal: lo que se comprobó

Todo se corrió el 25 de diciembre de 2026 con Godot 4.8-stable en una Mac con Apple Silicon. Lo que no se corrió está
al final, dicho así.

## Contenido
1. [Conseguir Godot sin instalarlo](#1-conseguir-godot-sin-instalarlo)
2. [Plantillas de exportación](#2-plantillas-de-exportación)
3. [Las acciones](#3-las-acciones)
4. [Lo que falla y no lo dice](#4-lo-que-falla-y-no-lo-dice)
5. [Fotos y película](#5-fotos-y-película)
6. [Exportar](#6-exportar)
7. [No comprobado](#7-no-comprobado)

## 1. Conseguir Godot sin instalarlo
Sale de https://godotengine.org/download/archive/4.8-stable/. Las sumas de control están en
el lanzamiento `4.8-stable` del repositorio `godotengine/godot` en GitHub. Pide «sí» antes de bajar.
En Mac hay un archivo por procesador: `uname -m` dice `arm64` (Apple Silicon) o `x86_64` (Intel). Usa la edición normal,
no la que dice «mono» o «.NET».

1. Baja el `.zip` y el `SHA512-SUMS.txt` de ese lanzamiento a una carpeta nueva.
2. Compara la suma (una huella del archivo que delata si llegó dañado o cambiado):
   ```bash
   grep ' Godot_v4.8-stable_macos.arm64.zip' SHA512-SUMS.txt | shasum -a 512 -c -
   ```
3. Descomprime y crea un archivo vacío llamado `_sc_` **al lado** de `Godot.app`. Con eso los ajustes y las plantillas
   quedan en `editor_data/`, en esa misma carpeta (modo autocontenido).
4. Pasa la ruta con `--godot` o en la variable `GODOT_BIN`. Sirve la ruta de `Godot.app`.

**No pongas `_sc_` dentro de `Godot.app`.** También activa el modo, pero rompe la firma de la app.

**El modo autocontenido no cubre todo.** Las partidas guardadas y los registros de cada juego (`user://`) siguen yendo a
la carpeta personal, incluso al importar. `correr-godot.mjs` los manda a una carpeta temporal al probar y al tomar fotos,
y también al importar y exportar si Godot es autocontenido.

## 2. Plantillas de exportación
Son el motor ya compilado para cada destino; deben ser de la misma versión que Godot. Dos caminos:
- **Con el editor:** menú Editor → administrar plantillas de exportación. Permite bajar solo algunas plataformas.
- **Por terminal:** `Godot_v4.8-stable_export_templates.tpz` (1.35 GB) es un zip. De su carpeta `templates/` copia lo que
  haga falta a `export_templates/4.8.stable/`, dentro de `editor_data/` si es autocontenido.

| Destino | Basta con |
|---|---|
| Mac | `macos.zip` |
| Web sin hilos (lo normal) | `web_nothreads_release.zip` |

Si faltan, Godot sí lo dice, sale con 1 y escribe la ruta exacta donde las busca.

## 3. Las acciones
`node "${CLAUDE_SKILL_DIR}/scripts/correr-godot.mjs" <acción> --proyecto <carpeta>`

| Acción | Lo que corre por dentro | Se da por buena si |
|---|---|---|
| `importar` | `--headless --path P --import` | Aparece `.godot/` y no hay errores en el registro |
| `probar` | `--headless --path P --fixed-fps 60 -- --prueba` | Imprime `PRUEBA {"pasa":true…}` |
| `fotos` | `--path P --resolution 1280x720 -- --fotos=C` | Hay fotos nuevas y no son de un solo color |
| `fotos --pelicula 3` | `--path P --write-movie C/toma.png --fixed-fps 30 --quit-after 90` | Hay cuadros nuevos |
| `exportar-mac` | `--headless --path P --export-release "Mac" …/juego.zip` | El `.zip` es nuevo y pesa lo esperado |
| `exportar-web` | `--headless --path P --export-release "Web" …/index.html` | Están html, js, wasm y pck |

- `--fixed-fps 60` sin ventana no espera al reloj: unos cinco minutos de juego corrieron en unos 11 segundos.
- Lo que va después de `--` es para el juego y se lee con `OS.get_cmdline_user_args()`.
- Importa siempre antes de correr un proyecto recién copiado: sin eso no conoce sus `class_name`.
- Fluidez real: `--print-fps` con ventana y sin `--fixed-fps` ni película.

## 4. Lo que falla y no lo dice
| Qué pasa | Qué hacer |
|---|---|
| Una bandera mal escrita (`--fixd-fps`) se ignora sin aviso | Usar solo las acciones cerradas |
| Dos palabras dentro de unas mismas comillas (`"--rendering-method gl_compatibility"`) cuentan como una bandera desconocida: también se ignora | Pasar cada palabra por separado |
| Un guion que no compila: importar, correr y `--check-only` salen con **0** | Buscar `SCRIPT ERROR` y `ERROR` en el registro |
| Un sombreador roto: también sale con 0 | Buscar `SHADER ERROR`; sale aun sin ventana |
| `--check-only` dice `Identifier not found` con un autoload que sí existe | Es falsa alarma. `sintaxis.gd` abre todo con los autoload cargados |
| `--check-only` no ve errores que solo pasan jugando | Correr la prueba |
| Al cerrar con sonido corriendo avisa `ObjectDB instances were leaked` | Parar el sonido y esperar 0.1 s antes de salir (`sonido.gd`). En modo película puede seguir; no afecta las fotos |
| La app exportada puede avisar al cerrar que quedó un sombreador de partículas sin liberar | Se vio al cerrar justo tras una foto; el juego ya había terminado |

`--validate-conversion-3to4` también busca nombres viejos, pero sale con 0 aunque los encuentre y da un error propio de
expresiones regulares. El revisor de esta skill cubre lo de un juego chico y sí sale con 1.

## 5. Fotos y película
- El guion espera `RenderingServer.frame_post_draw` y lee la textura de la ventana. Deja correr unos cuadros antes.
- La película no respeta `--resolution`: graba al tamaño de `project.godot`.
- La película también guarda un `.wav`: sirve para comprobar que el juego suena.
- Película con `--headless` hace que Godot se cierre de golpe (salió con 134). Las fotos piden una ventana real.

## 6. Exportar
- `export_presets.cfg` del proyecto base trae los ajustes «Mac» y «Web». El comando usa el **nombre** del ajuste, no el
  de la plataforma: con `macOS` falló y con `Mac` funcionó.
- La carpeta de salida debe existir; el script la crea.
- Si el ajuste no trae `include_filter` y `exclude_filter`, aunque vayan vacíos, exporta pero llena el registro de errores.
- **Mac:** sale una app para los dos procesadores con firma local (ad hoc). Corre en la Mac donde se hizo; en otra,
  macOS la va a frenar porque no está notarizada (revisada por Apple). Eso pide una cuenta de desarrollador.
- **Web:** la carpeta pesó unos 32 MB, casi todo el motor. Necesita un servidor: con doble clic no abre. Sin hilos no
  pide encabezados especiales. Corrió en Chrome con teclado real y sin errores en la consola.
- En la web no hay letras de respaldo del sistema: un símbolo que la fuente no trae (como una flecha) sale como un
  cuadrito. Escríbelo con palabras o agrega una fuente.

## 7. No comprobado
Exportar a Windows, Linux, Android o iPhone; `.dmg`; firma con certificado y notarización; Safari, Firefox y celulares;
un mando físico; Mac con Intel; la ruta de plantillas sin modo autocontenido.

Documentación oficial (consulta: 25 de diciembre de 2026):
https://docs.godotengine.org/en/stable/tutorials/editor/command_line_tutorial.html ·
https://docs.godotengine.org/en/stable/tutorials/io/data_paths.html ·
https://docs.godotengine.org/en/stable/tutorials/export/exporting_projects.html
