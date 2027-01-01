# App de celular

Consulta de las fuentes: 2026-12-25. Usa Capacitor 9.2.1 (mete tu juego web en una app). Antes de esto, el juego debe
jugarse bien con el dedo en el navegador del teléfono.

## Contenido
- [Preparar el proyecto](#preparar-el-proyecto)
- [iPhone](#iphone)
- [Android](#android)
- [Qué cambia en un teléfono](#qué-cambia-en-un-teléfono)
- [Tiendas](#tiendas)
- [Qué está probado](#qué-está-probado)

## Preparar el proyecto
Repite el comando del paso 4 con `--si-descarga`, `--plataforma ios`, `android` o `ambas`, y `--orientacion libre`,
`horizontal` o `vertical`. Queda en `salida/celular/`. Cada vez que cambies el juego, repite el mismo comando: actualiza
los dos proyectos sin borrar tus ajustes nativos. El ícono, la portada y el giro sí se vuelven a poner.

El identificador (`--id`) no se cambia después de publicar. El provisional, `com.ejemplo…`, no sirve para una tienda.

Requisitos: Node 24, Xcode 27 para iPhone, y Java 21 con Android 37 para Android.
https://capacitorjs.com/docs/updating/9-0

## iPhone
Solo en una Mac. Lo más simple: dentro de `salida/celular`, `npx cap open ios`, elegir un iPhone de prueba y pulsar el
botón de reproducir. Desde la terminal, en `salida/celular/ios/App`:

```bash
xcodebuild -project App.xcodeproj -scheme App -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath ../../armado CODE_SIGNING_ALLOWED=NO build
xcrun simctl boot "iPhone 17"
xcrun simctl install booted ../../armado/Build/Products/Debug-iphonesimulator/App.app
xcrun simctl launch booted com.sunombre.sujuego
xcrun simctl io booted screenshot ../../iphone.png
```

El simulador tarda: espera a que se quite «Preparando el juego» antes de tomar la foto. Si el diagnóstico dio
`DEVELOPER_DIR`, anteponlo a cada comando.

En un iPhone de verdad, la persona entra a Xcode con su cuenta de Apple. Gratis sirve en su propio equipo y el permiso
vence a los 7 días.

## Android
Lo más simple: `npx cap open android` y el botón de reproducir. Desde la terminal, en `salida/celular/android`:

```bash
./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n com.sunombre.sujuego/.MainActivity
adb exec-out screencap -p > ../android.png
```

La primera vez descarga más piezas y tarda; en nuestra prueba fueron 3 minutos. Al abrir a pantalla completa, Android
muestra una vez un aviso propio («Viewing full screen»): es del sistema y se cierra con un toque.

## Qué cambia en un teléfono
- **Muesca:** los botones usan márgenes `env(safe-area-inset-*)`. Revísalos en vertical y en horizontal.
- **Giro:** Android 16 en adelante no deja bloquearlo en tabletas. https://capacitorjs.com/docs/apis/screen-orientation
- **Guardado:** el sistema puede borrar lo que guarda una página. La plantilla lo copia al almacén de la app y lo
  recupera al abrir. https://capacitorjs.com/docs/guides/storage
- **Salir y volver:** el juego debe pausarse al irse y seguir con un toque. Prueba también que el sonido regrese.
- **Calor y batería:** eso solo se ve en un aparato real, tras varios minutos.
- **Sombras en iPhone:** si todo se ve oscuro, como a la sombra, apaga la capa «sombras» para confirmar la causa y pásalo
  a la skill `corregir`. Nos pasó en el simulador.

## Tiendas
| | Apple | Google Play |
|---|---|---|
| Cuenta | 99 USD al año | 25 USD una vez |
| Pide | armar con Xcode 26 o posterior; el motor dentro de la app | API 36; en cuentas personales nuevas, 12 personas probando 14 días seguidos |
| Riesgo | rechaza sitios web solo envueltos (regla 4.2) | revisión y prueba cerrada antes de publicar |

Fuentes: https://developer.apple.com/app-store/review/guidelines/ ·
https://support.google.com/googleplay/android-developer/answer/14151465

Mandar un `.apk` suelto no siempre funciona: Android empezó a pedir desarrolladores verificados en algunos países y lo
amplía en 2027. https://developer.android.com/developer-verification/guides/limited-distribution.md.txt

Subir a TestFlight, App Store o Play lleva su propio «sí» y lo hace la persona con su cuenta. No prometas aprobación.

## Qué está probado
El juego de ejemplo abrió, dibujó, jugó y recuperó lo guardado en el simulador de iPhone y en el emulador de Android.
Ningún aparato real ni tienda se ha probado.
