# Contra lo genérico

Una escena se ve genérica cuando nadie decidió nada. Contesta con algo que se señale en la foto; «sí, se ve bien» no
cuenta.

## Las siete preguntas

1. ¿Qué hora es y cómo se nota?
2. ¿Qué forma se repite y cuál es la única distinta?
3. ¿Qué es lo más claro de la imagen? ¿Es lo importante?
4. ¿Qué hay aquí que no habría en otro lugar del mismo género?
5. ¿Qué se mueve si no tocas nada?
6. ¿Qué huella dejó alguien que pasó antes?
7. ¿Qué dijimos que NO lleva, y no lo lleva?

## Qué la delata y cómo se corrige

| Se nota porque… | Arreglo |
|---|---|
| todo brilla | resplandor solo en el acento; lo demás, mate |
| morado y azul neón sin motivo | vuelve a la hora del día y saca los colores de ahí |
| árboles y rocas regados parejo | en grupos, con claros; `repartir({ acepta })` deja libre el camino |
| todos los objetos del mismo tamaño | uno enorme, pocos medianos, muchos chicos |
| el piso es un color liso | dos tonos y algo que diga qué pasó ahí: huellas, charco, sombra de nube |
| superficies de plástico | sube la aspereza (`roughness` de .8 a 1) y deja un solo material brillante |
| niebla gris | usa el color del horizonte, que es lo que hace el motor |
| el cielo es lo más bonito | falta una silueta contra él |
| objetos flotando o clavados | apóyalos con `altura(x, z)` y húndelos unos centímetros |
| la misma roca cincuenta veces | dos o tres semillas, giro y tamaño distintos |
| el personaje se pierde | otro tono de ropa, o la meta y él sobre fondos distintos |
| muchos efectos a la vez | apaga todo y vuelve a prender solo los que extrañes |

## Tres cosas baratas que dan carácter

- **Un detalle con historia.** Una silla mirando al mar cuenta más que veinte rocas.
- **Una rareza del mundo a la vista.** Si en `mundo/CANON.md` hay una ley rara, algo en pantalla la enseña.
- **Un vacío.** Una zona sin nada hace que lo siguiente importe.

## Lo que no hacemos

No copiamos el aspecto reconocible de un juego, película o serie. Tampoco prometemos que se vea como uno de estudio: con
código se logra algo propio y coherente, y eso es lo que buscamos.
