# 🎬 Video Availability Checker — Server Video Checker

> Verifica si tus videos embebidos están disponibles en el servidor. Funciona como **aplicación web** y como **extensión de Chrome/Edge**.

---

## 📸 Capturas de Pantalla

### Interfaz Principal

![Interfaz Principal](screenshots/screenshot_main.png)

### Resultado: Video Disponible

![Video Disponible](screenshots/screenshot_result.png)

### Extensión de Chrome — Badges en página

![Extensión Chrome](screenshots/screenshot_extension.png)

---

## 🚀 ¿Qué hace este proyecto?

**Video Availability Checker** tiene dos componentes:

### 1. 🌐 Aplicación Web (`index.html`)
Ingresa cualquier URL de video y el checker te dirá si el video está disponible o no, con vista previa incorporada.

### 2. 🧩 Extensión de Navegador (`extension/`)
Se instala en Chrome o Edge y **automáticamente** detecta y verifica todos los videos embebidos en cualquier página que visites — sin que tengas que hacer nada.

---

## ✨ Características

| Característica | Descripción |
|---|---|
| ✅ Verificación automática | Verifica videos al cargar la página |
| 🎯 Detección inteligente | Detecta enlaces de video en cualquier sitio |
| 🎨 Badges visuales | Indicadores ✓/✕/⏳ junto a cada enlace |
| 👁️ Vista previa | Reproduce el video directamente si está disponible |
| ⚡ Tiempo real | Verificación instantánea |
| 🔒 Privacidad | No recopila datos — todo es local |

---

## 🎯 Plataformas Soportadas

### Streaming de Anime / Películas / Series
- **DoodStream** (`dood.so`, `dood.watch`)
- **StreamTape** (`streamtape.com`)
- **Uqload** (`uqload.to`, `uqload.com`)
- **MyVidPlay** (`myvidplay.com`)
- **MixDrop** (`mixdrop.co`)
- **FileMoon** (`filemoon.sx`)
- **StreamWish** (`streamwish.com`)
- **MP4Upload** (`mp4upload.com`)
- **Zilla Networks** (`player.zilla-networks.com`)

### Plataformas Populares
- **YouTube** (`youtube.com`, `youtu.be`)
- **Vimeo** (`vimeo.com`)
- **Dailymotion** (`dailymotion.com`)

### Videos Directos
- Archivos `.mp4`, `.webm`, `.ogg`, `.mov`

---

## 📂 Estructura del Proyecto

```
server-video-Checker/
├── index.html              # Aplicación web principal
├── style.css               # Estilos del sitio web
├── script.js               # Lógica de verificación
├── screenshots/            # Capturas de pantalla
│   ├── screenshot_main.png
│   ├── screenshot_result.png
│   └── screenshot_extension.png
└── extension/              # Extensión de Chrome/Edge
    ├── manifest.json       # Configuración de la extensión (Manifest V3)
    ├── background.js       # Service worker
    ├── content.js          # Script inyectado en páginas
    ├── content.css         # Estilos para badges
    ├── popup/
    │   ├── popup.html      # Interfaz del popup
    │   ├── popup.js        # Lógica del popup
    │   └── popup.css       # Estilos del popup
    └── icons/
        ├── icon16.png
        ├── icon48.png
        └── icon128.png
```

---

## 🔧 Uso: Aplicación Web

1. Abre `index.html` en tu navegador (o visita el sitio desplegado)
2. Pega la URL del video en el campo de entrada
3. Haz clic en **"Verificar Video"**
4. El resultado te mostrará si el video está disponible con una vista previa

---

## 🧩 Uso: Extensión de Navegador

### Instalación Manual (Modo Desarrollador)

1. Descarga o clona este repositorio
2. Abre Chrome/Edge → `chrome://extensions/` (o `edge://extensions/`)
3. Activa **"Modo de desarrollador"** (esquina superior derecha)
4. Haz clic en **"Cargar extensión sin empaquetar"**
5. Selecciona la carpeta `extension/`
6. ¡Listo! El icono aparecerá en tu barra de herramientas

### Cómo funciona la extensión

```
Página carga → Extensión detecta links de video → Verifica cada uno
                                                         ↓
                                          ✓ Disponible  |  ✕ No disponible  |  ⏳ Verificando
```

---

## 🔍 Cómo Funciona la Verificación

El checker usa múltiples métodos según la plataforma:

| Plataforma | Método |
|---|---|
| YouTube | oEmbed API oficial |
| Vimeo | oEmbed API oficial |
| Videos directos | HTTP HEAD request + Content-Type |
| Otras plataformas | iframe oculto + detección de errores + no-cors fetch |

---

## 🛠️ Desarrollo

No requiere instalación ni build. Solo HTML, CSS y JS vanilla.

```bash
# Clona el repositorio
git clone git@github.com:j28c-run/server-video-Checker.git

# Abre la app web
open index.html

# O carga la extensión desde la carpeta extension/
```

---

## 📄 Licencia

MIT License — Libre para usar, modificar y distribuir.

---

## 🤝 Contribuciones

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-plataforma`)
3. Commit tus cambios (`git commit -m 'Add: soporte para NuevaPlataforma'`)
4. Push a la rama (`git push origin feature/nueva-plataforma`)
5. Abre un Pull Request

---

> **Nota de privacidad**: Esta herramienta no recopila ni envía datos a servidores externos. Toda la verificación se realiza localmente en tu navegador.
