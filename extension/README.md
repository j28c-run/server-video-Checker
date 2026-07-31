# Video Availability Checker - Extensión de Navegador

![Extension Icon](icons/icon128.png)

## 📖 Descripción

**Video Availability Checker** es una extensión de navegador que verifica automáticamente si los videos embebidos están disponibles en el servidor. Perfecta para sitios de anime, películas, series y cualquier página con múltiples servidores de video.

## ✨ Características

- ✅ **Verificación automática** de videos al cargar la página
- 🎯 **Detección inteligente** de enlaces de video en cualquier sitio
- 🎨 **Badges visuales** que indican disponibilidad
- 📊 **Estadísticas** de videos verificados
- ⚙️ **Configuración personalizable**
- 🚀 **Funciona con cualquier plataforma**: DoodStream, StreamTape, Uqload, MyVidPlay, YouTube, Vimeo, y más

## 🚀 Instalación

### Método 1: Instalación Manual (Modo Desarrollador)

1. **Descarga la extensión**
   - Descarga o clona este repositorio
   - Asegúrate de tener la carpeta `extension` completa

2. **Abre Chrome/Edge**
   - Navega a `chrome://extensions/` (o `edge://extensions/`)

3. **Activa el Modo Desarrollador**
   - Activa el switch "Modo de desarrollador" en la esquina superior derecha

4. **Carga la extensión**
   - Haz clic en "Cargar extensión sin empaquetar"
   - Selecciona la carpeta `extension`

5. **¡Listo!**
   - La extensión aparecerá en tu barra de herramientas
   - Visita cualquier sitio con videos embebidos para probarla

### Método 2: Desde Chrome Web Store (Próximamente)

La extensión estará disponible en Chrome Web Store próximamente.

## 📝 Cómo Usar

### Uso Automático

1. **Visita cualquier página** con videos embebidos
2. La extensión **detectará automáticamente** los enlaces de video
3. Verás **badges de verificación** junto a cada enlace:
   - 🔍 **Verificar** - Haz clic para verificar manualmente
   - ✓ **Disponible** - El video está disponible
   - ✕ **No disponible** - El video no existe o fue eliminado
   - ⏳ **Verificando...** - Verificación en progreso

### Uso Manual

1. Haz clic en el **icono de la extensión** en la barra de herramientas
2. Verás estadísticas de videos verificados
3. Opciones disponibles:
   - **Verificar página actual** - Fuerza la verificación de todos los videos
   - **Limpiar caché** - Borra el caché de verificaciones

### Configuración

En el popup de la extensión puedes configurar:

- **Verificación automática**: Verificar videos al cargar la página
- **Mostrar badges**: Mostrar/ocultar los indicadores visuales

## 🎯 Plataformas Soportadas

La extensión funciona con **cualquier plataforma de video**, incluyendo:

### Streaming de Anime/Películas
- DoodStream (`dood.so`, `dood.watch`)
- StreamTape (`streamtape.com`)
- Uqload (`uqload.to`, `uqload.com`)
- MyVidPlay (`myvidplay.com`)
- MixDrop (`mixdrop.co`)
- FileMoon (`filemoon.sx`)
- StreamWish (`streamwish.com`)
- MP4Upload (`mp4upload.com`)

### Plataformas Populares
- YouTube (`youtube.com`, `youtu.be`)
- Vimeo (`vimeo.com`)
- Dailymotion (`dailymotion.com`)

### Videos Directos
- Archivos MP4, WebM, OGG, MOV

## 🔧 Cómo Funciona

La extensión utiliza un método inteligente de verificación:

1. **Detecta enlaces** de video en la página
2. **Crea un iframe oculto** con la URL del video
3. **Lee el contenido** del iframe (permitido en extensiones)
4. **Busca patrones de error** comunes:
   - "Not Found"
   - "404"
   - "File was deleted"
   - "Video unavailable"
   - Y muchos más...
5. **Muestra el resultado** visualmente

## 📊 Ejemplo Visual

```
Servidor 1: DoodStream    [✓ Video disponible]
Servidor 2: StreamTape    [✕ Video no disponible]
Servidor 3: Uqload        [✓ Video disponible]
Servidor 4: MyVidPlay     [⏳ Verificando...]
```

## 🛠️ Desarrollo

### Estructura del Proyecto

```
extension/
├── manifest.json          # Configuración de la extensión
├── background.js          # Service worker
├── content.js             # Script inyectado en páginas
├── content.css            # Estilos para badges
├── popup/
│   ├── popup.html         # Interfaz del popup
│   ├── popup.js           # Lógica del popup
│   └── popup.css          # Estilos del popup
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### Modificar la Extensión

1. Edita los archivos necesarios
2. Ve a `chrome://extensions/`
3. Haz clic en el botón de **recargar** (🔄) en la tarjeta de la extensión
4. Recarga la página web para ver los cambios

## 🐛 Solución de Problemas

### La extensión no detecta videos

- **Verifica** que la página tenga enlaces con URLs de video
- **Recarga** la página después de instalar la extensión
- **Revisa** que la verificación automática esté activada en la configuración

### Los badges no aparecen

- **Activa** "Mostrar badges" en la configuración
- **Recarga** la página
- Algunos sitios pueden tener CSS que oculta los badges

### La verificación es lenta

- La verificación puede tardar hasta 15 segundos por video
- Esto es normal para asegurar precisión
- Puedes ajustar el timeout en el código si es necesario

## 📄 Licencia

MIT License - Libre para usar, modificar y distribuir

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas!

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📧 Soporte

Si encuentras algún problema o tienes sugerencias:

- Abre un **Issue** en GitHub
- Describe el problema detalladamente
- Incluye capturas de pantalla si es posible

## 🎉 Agradecimientos

Gracias por usar Video Availability Checker!

---

**Nota**: Esta extensión respeta la privacidad del usuario. No recopila ni envía datos a servidores externos. Toda la verificación se realiza localmente en tu navegador.
