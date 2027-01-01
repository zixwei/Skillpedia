<!-- Copyright (c) 2026 Enrique Rocha (@soyenriquerocha) · tododeia.com -->
# Conectores y llaves

**Ninguno hace falta.** El juego se construye con código: formas, texturas, sonido y música salen de aquí. No ofrezcas
conectores en la entrevista; esto es para cuando la persona pregunta o ya tiene uno.

## Recursos de afuera, en este orden
1. **Hecho con código.** Lo normal. Funciona en todos los destinos y no tiene licencia que cuidar.
2. **Bajado de un banco libre.** La persona lo descarga, o lo haces tú con su «sí». Consultado el 25 de diciembre de
   2026: [Poly Haven](https://polyhaven.com/license), [ambientCG](https://docs.ambientcg.com/license/) y
   [Kenney](https://kenney.nl/support) publican con licencia CC0 (uso libre, también comercial, sin crédito
   obligatorio). La licencia se revisa en la página de cada archivo antes de usarlo.
3. **Un generador con costo,** solo si la persona ya lo tiene conectado en Claude Code. Antes de cada uso dile qué se va
   a gastar y espera su «sí».

Todo lo que entra lleva su renglón en `recursos/REGISTRO.md`. Para el destino `artefacto`, un archivo de afuera tiene
que ir dentro del paquete: la página no puede cargarlo de otro sitio.

Nunca: sacar modelos, sonidos o mapas de juegos ajenos, ni usar un robot que copie páginas.

## Cómo se escribe un conector en `respuestas.json`
La clave `mcpServers` va igual que en `.mcp.json`. El instalador comprueba:
- `"type"` explícito: `"http"`, `"sse"` o `"stdio"`;
- `"url"` con `https://` en los dos primeros y `"command"` en el tercero;
- toda llave como `${VARIABLE}`, nunca el valor.

```json
{
  "mcpServers": {
    "ejemplo-modelos": {
      "type": "http",
      "url": "https://mcp.ejemplo.com/mcp",
      "headers": { "Authorization": "Bearer ${EJEMPLO_API_KEY}" }
    }
  }
}
```
Usa la dirección que dé la documentación oficial del servicio; si no la tienes, pídela. No la adivines. El instalador
agrega la variable, vacía, a `env.example`, y la persona pone el valor en `.env`.

## Si pega una llave en el chat
No la repitas. Dile que la cambie hoy en su servicio, que la nueva va solo en `.env`, y sigue sin usarla.
