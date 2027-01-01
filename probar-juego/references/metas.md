<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Metas de fluidez y cómo bajar el costo

Son puntos de partida propios. Ajústalos cuando midas en los aparatos donde se va a jugar.

## Metas por destino

| Destino | Cuadros por segundo | Llamadas de dibujo | Triángulos | ¿Se comprueba aquí? |
|---|---|---|---|---|
| Compu (web, artefacto, escritorio) | 60 | hasta 400 | hasta 2 millones | sí, solo para esta computadora |
| Celular de gama media | 30 | hasta 200 | hasta 600 mil | no: se cuenta el costo, la fluidez se mide en el aparato |

- **Cuadros por segundo:** cuántas imágenes nuevas salen cada segundo. Menos de 30 se siente a tirones.
- **Llamada de dibujo:** cada encargo que recibe la tarjeta gráfica. Mil objetos sueltos son mil encargos; mil copias
  del mismo objeto juntas pueden ser uno.
- **Triángulos:** las piezas con que se arma todo. Cuentan también los de las sombras.

La fluidez detiene la fase si no llega al 90 % de la meta, o si el cuadro lento típico tarda más del doble. Llamadas y
triángulos solo avisan, porque el mismo número pesa distinto en cada máquina.

## Lo que esta medición no puede decir
- Cómo corre en un celular, aunque la ventana mida lo mismo.
- Cómo corre en otra computadora. Una muy potente esconde los problemas.
- Nada, si dibuja el procesador. El script reconoce ese caso por el nombre (SwiftShader, llvmpipe y parecidos) y no
  opina.
- Cuánto se calienta el aparato ni cuánta batería gasta. Eso se ve jugando diez minutos en él.
- El costo exacto de un cuadro: los milisegundos sirven para comparar tu juego antes y después de un cambio.

El navegador suele topar los cuadros con la pantalla. Por eso 60 puede significar «justo» o «sobrado»: mira también el
costo de un cuadro. Con `--con-ventana` algunas pantallas llegan a 120.

El esqueleto baja solo su calidad si no alcanza. Si sale «el juego bajó su calidad», los cuadros se salvaron a costa de
la imagen: todavía hay algo que aligerar.

## Bajar el costo, en este orden
De lo que casi no se nota a lo que sí. Un cambio, una medición; si no ayudó, regrésalo.

1. **Mide por capas.** `medir.mjs --capas` apaga cada una y dice cuánto pesa. Empieza por la más cara.
2. **Junta lo repetido.** Árboles, rocas y pasto con `sembrar()`; piezas fijas con `fundir()`. Baja llamadas sin
   cambiar la imagen.
3. **Quita lo que no se ve.** Objetos detrás de la niebla, bajo el agua o a espaldas del jugador.
4. **Aligera lo lejano.** Menos lados en lo que mide pocos píxeles.
5. **Sombras.** Solo de lo que está cerca y pisa el suelo; luego baja su tamaño.
6. **Transparencias encimadas.** Humo, espuma y partículas grandes cuestan por píxel: menos motas y más chicas.
7. **Resolución.** Baja un poco los píxeles antes de quitar una luz que da el ambiente.
8. **Apaga una capa** en aparatos lentos, y dilo en ajustes.

Si lo caro no es el dibujo sino el movimiento, las capas no cambian nada. Revisa rivales, choques y búsquedas de ruta:
suelen repetirse 120 veces por segundo cuando bastaría con cinco.

## Prueba en el teléfono
1. Empaca para web y ábrelo en un teléfono de gama media, no en el mejor que tengas.
2. Juega tres minutos en la parte con más cosas a la vista.
3. Anota modelo, si hubo tirones, si se calentó y si los botones se alcanzan con el pulgar.
4. Hasta entonces, el informe dice «fluidez en celular: NO MEDIDO».
