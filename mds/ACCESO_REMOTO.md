# Acceso Remoto por Internet con ngrok

## Método 1: Instalación Simple (Recomendado)

### Paso 1: Descargar ngrok
1. Ve a: https://ngrok.com/download
2. Descarga la versión para **Windows (64-bit)**
3. Extrae el archivo ZIP
4. Copia el archivo `ngrok.exe` a este directorio del proyecto

### Paso 2: Obtener tu token
1. Regístrate gratis en: https://dashboard.ngrok.com/signup
2. Ve a: https://dashboard.ngrok.com/get-started/your-authtoken
3. Copia tu token (algo como: `2abc123def456ghi789jkl`)

### Paso 3: Configurar ngrok (SOLO LA PRIMERA VEZ)
Abre PowerShell en este directorio y ejecuta:
```powershell
.\ngrok.exe config add-authtoken TU_TOKEN_AQUI
```
Reemplaza `TU_TOKEN_AQUI` con tu token real.

### Paso 4: Iniciar el servidor Node.js
```powershell
npm start
```
Deja esta terminal abierta.

### Paso 5: Iniciar ngrok (en OTRA terminal)
Abre una NUEVA terminal PowerShell en este directorio y ejecuta:
```powershell
.\ngrok.exe http 3000
```

### Paso 6: Obtener la URL pública
ngrok te mostrará algo como:
```
Forwarding    https://abc123.ngrok-free.app -> http://localhost:3000
```

Usa esa URL:
- **Marcador**: `https://abc123.ngrok-free.app`
- **Controles**: `https://abc123.ngrok-free.app/judge.html`

---

## Método 2: Usando el archivo de configuración

Si ya configuraste tu token, puedes usar:
```powershell
.\ngrok.exe start powerlifting --config ngrok.yml
```

Pero primero edita `ngrok.yml` y reemplaza `TU_TOKEN_AQUI` con tu token.

---

## Solución de Problemas

### ❌ Error: "ngrok no se reconoce como comando"
**Solución**: Asegúrate de estar en el directorio donde está `ngrok.exe` o usa `.\ngrok.exe`

### ❌ Error: "authentication failed"
**Solución**: Ejecuta primero:
```powershell
.\ngrok.exe config add-authtoken TU_TOKEN_AQUI
```

### ❌ Error: "failed to start tunnel"
**Solución**: Verifica que el servidor Node.js esté corriendo (`npm start`) antes de iniciar ngrok.

### ❌ Error: "address already in use"
**Solución**: Ya tienes ngrok corriendo. Cierra la otra ventana o usa el túnel existente.

### ❌ ngrok se cierra inmediatamente
**Solución**:
1. Abre PowerShell como Administrador
2. Navega a este directorio: `cd "ruta\a\este\directorio"`
3. Ejecuta: `.\ngrok.exe http 3000`

---

## URLs Actuales

**Red Local (misma WiFi):**
- Marcador: http://TU_IP_LOCAL:3000
- Controles: http://TU_IP_LOCAL:3000/judge.html

**Con ngrok (Internet público):**
- La URL cambia cada vez que reinicias ngrok (versión gratuita)
- Ejemplo: https://abc123.ngrok-free.app

---

## Notas Importantes

✅ **Cuenta gratuita**: 40 conexiones/minuto (suficiente para tu uso)
✅ **Dos terminales**: Una para `npm start`, otra para `ngrok`
⚠️ **URL temporal**: La URL de ngrok cambia al reiniciar (versión gratuita)
⚠️ **Mantén abiertas**: Ambas terminales deben permanecer abiertas

---

## Archivos Batch para facilitar el uso

Haz doble clic en:
- `instalar.bat` - Instala las dependencias (solo la primera vez)
- `iniciar.bat` - Inicia el servidor Node.js
- `ngrok.bat` - Inicia ngrok (créalo después de descargar ngrok.exe)
