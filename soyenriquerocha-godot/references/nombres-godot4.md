<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Nombres de Godot 4

Mucho código de ejemplo es de Godot 3 y no corre. `revisar-godot.mjs` busca estos nombres antes de correr nada.

## Nodos y recursos
| Viejo | Hoy |
|---|---|
| `Spatial`, `Camera`, `MeshInstance`, `RayCast` | `Node3D`, `Camera3D`, `MeshInstance3D`, `RayCast3D` |
| `KinematicBody`, `RigidBody`, `StaticBody`, `Area` | `CharacterBody3D`, `RigidBody3D`, `StaticBody3D`, `Area3D` |
| `DirectionalLight`, `OmniLight`, `SpotLight` | Los mismos con `3D` al final |
| `Particles`, `ParticlesMaterial` | `GPUParticles3D`, `ParticleProcessMaterial` |
| `SpatialMaterial`, `CubeMesh` | `StandardMaterial3D`, `BoxMesh` |
| `PoolVector3Array`, `Quat`, `Transform` | `PackedVector3Array`, `Quaternion`, `Transform3D` |
| `VisualServer`, `AudioStreamSample` | `RenderingServer`, `AudioStreamWAV` |

## Guiones (`.gd`)
| Viejo | Hoy |
|---|---|
| `export var x`, `onready var x`, `tool` | `@export var x`, `@onready var x`, `@tool` |
| `yield(nodo, "senal")` | `await nodo.senal` |
| `boton.connect("pressed", self, "_tocar")` | `boton.pressed.connect(_tocar)` |
| `escena.instance()` | `escena.instantiate()` |
| `get_tree().change_scene("…")` | `get_tree().change_scene_to_file("…")` |
| `velocity = move_and_slide(velocity, Vector3.UP)` | `move_and_slide()` después de asignar `velocity` |
| Nodo `Tween` | `create_tween()` |
| `translation`, `deg2rad()`, `rand_range()`, `stepify()` | `position`, `deg_to_rad()`, `randf_range()`, `snapped()` |
| `File.new()`, `Directory.new()` | `FileAccess.open()`, `DirAccess.open()` |

## Sombreadores (`.gdshader`, antes `.shader`)
| Viejo | Hoy |
|---|---|
| `hint_color` | `source_color` |
| `WORLD_MATRIX`, `CAMERA_MATRIX` | `MODEL_MATRIX`, `INV_VIEW_MATRIX` |
| `TRANSMISSION`, `NORMALMAP` | `BACKLIGHT`, `NORMAL_MAP` |
| `SCREEN_TEXTURE`, `DEPTH_TEXTURE` | `uniform sampler2D x : hint_screen_texture` o `hint_depth_texture` |

## Escenas (`.tscn`)
- Empieza con `[gd_scene format=3]`. `load_steps` y `unique_id` no hacen falta.
- Orden: recursos externos, recursos internos, nodos, conexiones. Cada recurso va antes de quien lo usa.
- Una sola raíz, sin `parent`. Sus hijos llevan `parent="."`; los demás, la ruta sin el nombre de la raíz.
- `unique_name_in_owner = true` permite buscar un nodo con `%Nombre` aunque lo muevas de lugar.
- Un guion que guarda una escena debe poner `nodo.owner = raiz` a cada nodo, o se guarda vacía.

Guía oficial de cambios (consulta: 25 de diciembre de 2026):
https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
