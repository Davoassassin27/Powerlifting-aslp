# GUÍA RÁPIDA - Marcador de Powerlifting

## 🚀 Inicio Rápido

### 1️⃣ Primera vez (Instalación)
```bash
npm install
```
O haz doble clic en: `instalar.bat`

### 2️⃣ Iniciar el servidor
```bash
npm start
```
O haz doble clic en: `iniciar.bat`

El servidor te mostrará:
```
Servidor corriendo en:
  Local:   http://localhost:3000
  Red:     http://192.168.X.X:3000
```

### 3️⃣ Abrir en los dispositivos

**En la misma WiFi:**
- **Marcador (pantalla/proyector)**: http://192.168.X.X:3000
- **Controles de jueces (tablets/móviles)**: http://192.168.X.X:3000/judge.html

---

## 🌐 Acceso por Internet (ngrok)

⚠️ **IMPORTANTE**: Si tu red tiene Fortinet u otro firewall corporativo, ngrok puede estar bloqueado.
👉 **Solución**: Lee el archivo `ALTERNATIVAS_NGROK.md` para otras opciones.

### Requisitos previos:
1. ✅ Servidor Node.js corriendo (`npm start`)
2. ✅ Descargar `ngrok.exe` de: https://ngrok.com/download
3. ✅ Copiar `ngrok.exe` a este directorio
4. ✅ Registrarte en ngrok y obtener tu token

### Configurar ngrok (SOLO LA PRIMERA VEZ):
```powershell
.\ngrok.exe config add-authtoken TU_TOKEN_AQUI
```

### Iniciar ngrok:
```powershell
.\ngrok.exe http 3000
```
O haz doble clic en: `ngrok.bat`

ngrok te dará una URL pública como: `https://abc123.ngrok-free.app`

**Comparte esta URL con los jueces remotos:**
- Marcador: `https://abc123.ngrok-free.app`
- Controles: `https://abc123.ngrok-free.app/judge.html`

---

## 🔥 Alternativa: Cloudflare Tunnel (Funciona con Fortinet)

Si ngrok no funciona por el firewall:

1. **Descarga Cloudflare Tunnel**:
   - https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe
   - Renombra a `cloudflared.exe` y copia a este directorio

2. **Inicia el servidor**: `npm start`

3. **Inicia Cloudflare** (doble clic en `cloudflare.bat` o ejecuta):
   ```powershell
   .\cloudflared.exe tunnel --url http://localhost:3000
   ```

4. **Copia la URL** que te muestra (ejemplo: `https://abc-123.trycloudflare.com`)

**Ver más alternativas en**: `ALTERNATIVAS_NGROK.md`

---

## 🌐 Acceso por Internet (ngrok)

### Requisitos previos:
1. ✅ Servidor Node.js corriendo (`npm start`)
2. ✅ Descargar `ngrok.exe` de: https://ngrok.com/download
3. ✅ Copiar `ngrok.exe` a este directorio
4. ✅ Registrarte en ngrok y obtener tu token

### Configurar ngrok (SOLO LA PRIMERA VEZ):
```powershell
.\ngrok.exe config add-authtoken TU_TOKEN_AQUI
```

### Iniciar ngrok:
```powershell
.\ngrok.exe http 3000
```
O haz doble clic en: `ngrok.bat`

ngrok te dará una URL pública como: `https://abc123.ngrok-free.app`

**Comparte esta URL con los jueces remotos:**
- Marcador: `https://abc123.ngrok-free.app`
- Controles: `https://abc123.ngrok-free.app/judge.html`

---

## 📱 Cómo usar la aplicación

### Marcador Principal (Pantalla grande)
1. Abre: http://TU_IP:3000
2. Verás 3 círculos blancos (luces)
3. Los círculos cambiarán de color cuando los jueces voten

### Control de Jueces (Tablets/Móviles)
1. Abre: http://TU_IP:3000/judge.html
2. Selecciona tu posición:
   - **Juez Izquierdo**
   - **Juez Central** (puede resetear)
   - **Juez Derecho**
3. Presiona los botones:
   - **BLANCO** - Sin decisión
   - **AZUL** - Levantamiento válido ✅
   - **ROJO** - Levantamiento nulo ❌

### Juez Central (Funciones especiales)
- Tiene un botón adicional: **RESETEAR MARCADOR**
- Úsalo para volver todas las luces a blanco

---

## ❓ Problemas Comunes

### ❌ "npm no se reconoce como comando"
**Solución**: Instala Node.js desde https://nodejs.org/

### ❌ "No puedo acceder desde otro dispositivo"
**Solución**: 
- Verifica que estén en la misma WiFi
- Usa la IP que muestra el servidor (no localhost)
- Desactiva el firewall temporalmente

### ❌ "ngrok no funciona"
**Solución**: Lee `ACCESO_REMOTO.md` para instrucciones detalladas

### ❌ "Las luces no cambian"
**Solución**: 
- Refresca la página del marcador (F5)
- Verifica que el servidor esté corriendo
- Revisa la consola del navegador (F12)

---

## 📁 Archivos del Proyecto

```
powerlifting-marcador/
├── instalar.bat           # Instalar dependencias
├── iniciar.bat            # Iniciar servidor
├── ngrok.bat              # Iniciar ngrok
├── server.js              # Servidor Node.js
├── package.json           # Configuración
├── ACCESO_REMOTO.md       # Guía detallada de ngrok
└── public/
    ├── index.html         # Marcador principal
    ├── judge.html         # Control de jueces
    └── styles.css         # Estilos
```

---

## 🛠️ Tecnologías

- **Node.js** - Servidor backend
- **Express** - Framework web
- **Socket.io** - WebSockets en tiempo real
- **HTML5/CSS3/JavaScript** - Frontend

---

## 📞 Soporte

Para más detalles sobre acceso remoto por internet, consulta: `ACCESO_REMOTO.md`
