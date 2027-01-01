# App de computadora

Consulta de las fuentes: 2026-12-25. Usa Electron 45.8.2 (un navegador que solo abre tu juego) y electron-builder
26.18.0 (el que arma la app).

## Armarla
Con permiso para descargar: repite el comando del paso 4 con `--si-descarga`. Baja más de 100 MB la primera vez. La app
queda en `salida/escritorio/salida/`. En nuestra prueba ocupó 251 MB: casi todo es el navegador, no el juego.

Sin permiso, el proyecto queda listo y la persona corre, dentro de `salida/escritorio`: `npm install` y `npm run mac`
(o `windows`, o `linux`). Todos llevan `--publish never`: arman y no suben.

Opciones: `--pantalla-completa` para que abra así. F11 la prende y la apaga; en Mac también está en el menú «Ver».

## Cómo te cuida
El juego corre aislado: no puede leer archivos, abrir otras ventanas ni salir a internet. three.js va dentro. Si tu
juego necesita un servidor, esta plantilla lo bloquea a propósito.

## Abrirla en otra computadora
- **Mac:** sale con firma local («ad hoc»), que sirve para la tuya. En otra Mac, el sistema avisa que no conoce al
  autor. Se abre desde Ajustes del Sistema, Privacidad y seguridad. https://support.apple.com/en-us/102445
- **Windows:** sin firma aparece un aviso azul de protección. Ármala en una computadora con Windows y pruébala ahí.
- **Procesador:** la app sale para el tipo de Mac donde se armó. Una hecha en Apple silicon no abre en una Mac Intel.

## Firmarla para vender
- **Apple:** 99 USD al año, y además hay que notarizarla (mandarla a Apple para que la revise una máquina).
  https://developer.apple.com/programs/whats-included/
- **Windows:** el servicio de Microsoft acepta personas solo de Estados Unidos y Canadá, y su lista de países para
  empresas no incluye Latinoamérica. La otra vía es comprar un certificado a un revendedor; pide cotización.
  https://learn.microsoft.com/en-us/azure/artifact-signing/quickstart

Notarizar manda tu app a Apple: es un envío y lleva su propio «sí». Para firmar de verdad hay que cambiar
`mac.identity` en `package.json`; hazlo solo con la persona y su certificado.

## Steam
| Qué | Cuánto |
|---|---|
| Cuota | 100 USD por juego; no se reembolsa, pero se recupera al llegar a 1,000 USD de ingreso ajustado |
| Espera entre pagar y lanzar los primeros títulos | 21 días |
| Página «próximamente» visible | 2 semanas |
| Revisión | 1 a 5 días |
| Verificación de impuestos | hasta 30 días |
| Material | cinco capturas y un tráiler |
| Mac | app de 64 bits y notarizada |

Cuenta más de un mes desde que se decide. Fuentes: https://partner.steamgames.com/doc/gettingstarted/onboarding ·
https://partner.steamgames.com/doc/store/application/platforms

Steam también pregunta por la IA: pide describir arte, sonido, historia o traducciones hechos con su ayuda.
https://partner.steamgames.com/doc/gettingstarted/contentsurvey

Para ensayar la subida, el archivo de configuración acepta `Preview`, que no sube nada. La subida real necesita «sí», y
la contraseña la escribe la persona. https://partner.steamgames.com/doc/sdk/uploading

## Qué está probado
La plantilla se armó y abrió en una Mac con Apple silicon: dibujó, guardó datos y bloqueó la salida a internet. Windows,
Linux, notarización y Steam no se han probado.
