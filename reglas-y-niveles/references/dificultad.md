# Dificultad

## Las palancas

| Palanca | Más fácil | Se siente como |
|---|---|---|
| aviso del rival | más largo | justo |
| vida | más | tranquilo |
| tiempo | más, o sin límite | sin prisa |
| cuántos a la vez | menos | ordenado |
| distancia de los saltos | menor | seguro |
| dónde regresas al caer | más cerca | se puede insistir |
| velocidad del rival | menor | lento; úsala al final |

Mueve primero el aviso y el regreso: bajan la frustración sin quitar el reto.

## Que la persona elija

`DIFICULTADES` en `desde-datos.js` trae `tranquila`, `normal` e `intensa`. Solo multiplican; el nivel es el mismo. Para
que se pueda elegir, agrega en la sección de ajustes de `index.html`:

```html
<label>Dificultad <select data-ajuste="dificultad">
  <option value="tranquila">Tranquila: más vida y más tiempo</option>
  <option value="normal">Normal</option>
  <option value="intensa">Intensa: menos vida, rivales más rápidos</option>
</select></label>
```

y en `estilo.css`, para que se pueda tocar y leer:

```css
select{font:inherit;min-height:48px;max-width:100%;padding:0 12px;border-radius:10px;border:2px solid #fff6;background:#16323c;color:#fff}
```

Cuenta desde la siguiente partida. Dilo en pantalla. Cambiarla nunca borra el avance ni se burla de nadie.

Aparte van «Jugar sin límite de tiempo» y «Menos movimiento»: son acceso, no dificultad, y no quitan premios.

## La curva

No tiene que subir siempre. Sube dentro de una idea, baja al presentar la siguiente y deja el momento más intenso para
el penúltimo tramo; el último puede ser más corto y celebrar.

## Probar con gente

1. **De tres a cinco personas** que no lo hayan visto. Es nuestro punto de partida para un juego chico.
2. **Dales el control y calla.** Si explicas, ya no sabes si se entiende.
3. **Anota dónde,** no qué opinan: dónde se detuvo, dónde perdió, cuántas veces.
4. **Pregunta después:** ¿qué intentabas hacer? ¿Qué fue injusto?
5. **Cambia una sola cosa** y vuelve a probar.

Tú, que lo hiciste, ya juegas demasiado bien: si a ti te parece justo, quizá sea difícil.

No escribas tasas ni promedios si nadie los midió: `[FALTA: verlo jugar a tres personas]`.
