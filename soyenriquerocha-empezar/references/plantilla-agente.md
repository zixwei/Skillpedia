<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Lo que se escribe en el proyecto

## Contenido
- [El árbol](#el-árbol)
- [Respuestas](#respuestas)
- [Qué pasa con lo que ya existe](#qué-pasa-con-lo-que-ya-existe)
- [Errores que rompen la carpeta](#errores-que-rompen-la-carpeta)

## El árbol
La plantilla vive en `plantilla-agente/` del plugin. El instalador la copia y rellena sus campos con
`.arquitecto/respuestas.json`. `juego/` y `tareas.json` no vienen en la plantilla: los crean `nuevo-juego.mjs` y la skill
`plan-del-juego`.
```
CLAUDE.md                   lo que Claude lee al abrir la carpeta: reglas del motor, fases, qué skill usar
ESTADO.md                   en qué fase va, qué se hizo, qué sigue
DISENO.md                   bucle, ganar, perder, tamaño, destino y lo que quedó para después
tareas.json                 la lista de construcción, con la prueba de cada tarea (fase 3)
mundo/CANON.md              fijo, rumor, abierto y lo que se ve o se juega
arte/FICHA.md               cómo se ve y lo prohibido
recursos/REGISTRO.md        archivos de afuera, con licencia
juego/                      el juego; nace como «Tres luces», ya jugable
pruebas/partida.mjs fotos/  una partida que se juega sola y sus fotos
memoria/                    voz, marca (identidad del juego), metas, bitacora y aprendizajes
trabajo/                    entregas que no son el juego, con su recibo.md
.claude/agents/             probador, director-de-arte y revisor
.claude/rules/              juego, mundo y trabajo; escena y publico solo si aplican
.claude/settings.json       permisos sanos y la guardia
.claude/hooks/              la guardia: un programa que frena publicar o gastar hasta que digas «sí»
.arquitecto/                la entrevista, las respuestas y el registro de lo instalado
env.example  .gitignore     ninguna llave hace falta; salida/, node_modules/ y .env fuera de git
```
- `rules/escena.md` se instala con `TIPO` «escena». `rules/publico.md`, cuando `SENSIBLE` no es «ninguno».
- `CLAUDE.md` importa `voz`, `marca`, `metas` y `aprendizajes`. La bitácora no, porque crece.

## Respuestas
`.arquitecto/respuestas.json` es un objeto JSON con los campos de
[entrevista.md](entrevista.md#de-respuesta-a-campo). Tres ejemplos completos, que las pruebas del plugin instalan de
verdad:
- [isla-con-barco.json](../assets/ejemplos/isla-con-barco.json): juego S para un enlace.
- [plataformas.json](../assets/ejemplos/plataformas.json): juego S para web, con algo de pelea y edad.
- [escena.json](../assets/ejemplos/escena.json): escena XS para ver, sin reglas.

Toma la forma, no el contenido: cada persona sale con su propio mundo. Un texto va en un solo renglón, sin `---`; una
lista va como lista JSON.

Si el plan dice que falta un campo que no está en la tabla de la entrevista, es un error del plugin: avísalo, no lo
inventes.

## Qué pasa con lo que ya existe
| Caso | Qué hace el instalador |
|---|---|
| No existe | Lo crea |
| Está en `memoria/`, `trabajo/`, `juego/`, `mundo/`, `arte/`, `recursos/`, `pruebas/` o `salida/`, o es `DISENO.md` o `tareas.json` | **Nunca lo toca** |
| `ESTADO.md` | Solo le agrega una línea en «Qué se hizo» |
| `CLAUDE.md`, regla o subagente que alguien editó después de instalar | No lo pisa; la versión nueva queda en `.arquitecto/nuevo/` |
| Los mismos, sin editar | Los actualiza, con copia en `.respaldo/<fecha-hora>/` |
| `CLAUDE.md` de otro proyecto, anterior a esta instalación | Lo pisa con copia; dilo antes del «sí» |
| `.claude/hooks/` | Siempre al día, con copia: es la guardia |
| `.claude/settings.json` | Junta los dos y quita permisos amplios, diciéndolo |
| `.gitignore` y `env.example` | Agrega solo los renglones que faltan |
| `.mcp.json` | Junta los servidores; uno con el mismo nombre se reemplaza, con copia |

Se niega si el destino es el plugin, la carpeta personal, `~/.claude`, una carpeta del sistema o un enlace simbólico; si
las respuestas traen algo que parece una llave; o, con `--si`, si falta un campo.

## Errores que rompen la carpeta
1. Un campo sin rellenar o `CLAUDE.md` de 200 líneas o más.
2. `DISENO.md` y el brief cuentan juegos distintos.
3. `settings.json` sin la guardia, o con permisos que dejan pasar todo.
4. Un dato en «Fijo» que nadie ve ni juega.
5. Un archivo de afuera dentro de `juego/` sin su renglón en `recursos/REGISTRO.md`.
