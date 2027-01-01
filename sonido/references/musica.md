# Música desde una emoción

`sonido.musica({ tono, modo, pulso, acordes, melodia, bajo, ritmo, brillo, peligro, semilla })` calcula un bucle una
vez y lo repite. No gasta mientras juegas.

## Seis arranques

```js
export const MUSICA = {
  calma:    { tono: 're',  modo: 'lidio',   pulso: 72,  acordes: [1, 5, 2, 4], ritmo: 0, bajo: false },
  aventura: { tono: 'sol', modo: 'mayor',   pulso: 112, acordes: [1, 5, 6, 4], ritmo: .7 },
  misterio: { tono: 'la',  modo: 'dorico',  pulso: 80,  acordes: [1, 4, 1, 7], ritmo: .2 },
  peligro:  { tono: 'mi',  modo: 'frigio',  pulso: 132, acordes: [1, 2, 1, 7], ritmo: 1, brillo: .2 },
  tristeza: { tono: 're',  modo: 'menor',   pulso: 66,  acordes: [1, 6, 3, 7], ritmo: 0 },
  carrera:  { tono: 'do',  modo: 'dorico',  pulso: 138, acordes: [1, 3, 7, 4], ritmo: 1, brillo: .7 },
};
```

Son un criterio nuestro. Lo que decide es si le sirve a tu escena.

## Qué mueve cada número

| Campo | Qué es | Más o menos |
|---|---|---|
| `modo` | la escala, es decir, el humor | `lidio` flota, `mayor` abre, `dorico` intriga, `menor` entristece, `frigio` amenaza |
| `pulso` | tiempos por minuto | 60 a 80 calma, 100 a 120 avanza, 130 o más urge |
| `acordes` | números de la escala | más acordes, tarda más en repetirse |
| `ritmo` | cuánta percusión, de 0 a 1 | 0 en lugares tranquilos |
| `brillo` | cuánto agudo | bajo se siente lejano u oscuro |
| `melodia`, `bajo`, `colchon` | apagar una parte | sin melodía cansa menos |
| `semilla` | otra melodía con la misma receta | prueba tres |

## Que no canse

- Usa seis u ocho acordes si el nivel dura más de dos minutos.
- Quita la melodía al explorar y déjala para llegar a algo.
- Cambia de música por zona, no por minuto. `sonido.musica(otra)` hace el cambio con un fundido corto.

## Peligro

```js
sonido.musica({ ...MUSICA.misterio, peligro: true });
sonido.peligro(persiguen ? 1 : 0); // en cada cuadro; también valen los intermedios
```

La capa nace con la canción y del mismo largo: entra siempre a compás. Que entre **antes** del golpe, no con él.

## Música de fuera

Revisa la licencia con `modelos-y-texturas`. Las de servicios que generan música suelen limitar el uso según tu plan o
tus ingresos: lee las suyas y guarda la prueba. Si el juego se transmite en video, una canción conocida puede bloquear
el video de quien lo juega.
