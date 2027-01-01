# Composición y luz

Los números son puntos de partida nuestros: ajústalos mirando la foto.

## El encuadre

- **Tres planos.** Algo cerca que da escala (roca, rama, baranda), el lugar donde juegas y algo lejos que invita. Si
  falta el de cerca, el mundo parece maqueta.
- **Personaje en un tercio, destino en el otro.** Centrados los dos, uno tapa al otro.
- **Una sola forma enorme.** El destino mide al menos el doble que todo lo que lo rodea y se ve desde la entrada.
- **Horizonte fuera de la mitad.** Más cielo da calma y tamaño; más suelo da camino y peligro.
- **Aire en vertical.** En un celular de pie la imagen es angosta: abre la vista (unos 60 grados) y mira hacia el
  personaje. Las miniescenas ya lo hacen con `c.aspect < 1`.

Ojo con los ejes del motor: con rumbo 0 miras a +z y **x crece hacia la izquierda** de la pantalla.

## Silueta

Prueba de tres segundos: apaga las capas con la tecla 0 y achica la ventana. ¿Todavía distingues al personaje, la meta y
lo peligroso? Si no, cambia su forma o ponle detrás un fondo de otro tono. El color no salva una silueta confusa.

Da una familia de formas a cada cosa: redondo para lo amable, picos para lo que lastima, recto para lo construido.
Rompe la regla solo cuando quieras sorprender.

## Luz

| Quiero | Sol (`sun`) | Qué cuidar |
|---|---|---|
| drama y sombras largas | altura de 8° a 20°, de lado | que la sombra no tape el camino |
| silueta fuerte, contraluz | bajo, detrás de la meta | sube el color de sombra o el personaje queda negro |
| claridad para jugar | 40° a 55°, de lado | es la opción segura en plataformas |
| mediodía duro | más de 60° | aplana: necesita formas con mucho relieve |
| noche | luz fría y tenue | luces cálidas pequeñas marcan la ruta |

`sun` es una dirección `[x, y, z]`, y `y` es la altura: `.17` son unos 10 grados y `.74`, unos 48.

- **Lo más claro junto a lo más oscuro** solo una vez por pantalla: ahí mira la gente. Ponlo en la meta.
- **Sombra con color.** Nunca negra ni gris: fría si el sol es cálido, cálida si es frío. Lo controla `shade`.
- **Luz de borde.** Un sol algo detrás del personaje le dibuja el contorno y lo despega del fondo.
- **Niebla para separar planos,** no para tapar. Si apagada se ve igual, falta profundidad en la escena.

## Orden de los efectos

1. Sombras. 2. Niebla. 3. Nubes o cielo. 4. Algo que se mueva solo (pasto, agua, polvo). 5. Resplandor en el acento.
6. Color final. Grano, viñeta y rayos van al último y suelen sobrar.

Quitar los efectos finales de imagen (resplandor, rayos, viñeta, grano, color, nitidez) casi no ahorra tiempo de dibujo:
comparten una misma pasada. Decide por cómo se ve, no por velocidad.
