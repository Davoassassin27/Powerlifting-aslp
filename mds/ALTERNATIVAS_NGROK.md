# Alternativas a ngrok (Para redes con Fortinet/Firewall)

## 🚨 Problema: Red con Fortinet/Firewall Corporativo

Si tu red tiene Fortinet u otro firewall que bloquea ngrok, aquí tienes alternativas:

---

## ✅ Opción 1: Usar tu Hotspot de Móvil (MÁS SIMPLE)

### Ventajas:
- ✅ No requiere configuración
- ✅ Funciona inmediatamente
- ✅ Sin restricciones de firewall

### Pasos:
1. **Activa el hotspot** en tu teléfono móvil
2. **Conecta tu PC** al hotspot del móvil
3. **Conecta los dispositivos de los jueces** al mismo hotspot
4. **Inicia el servidor**: `npm start`
5. El servidor mostrará tu IP (ejemplo: `192.168.43.1:3000`)
6. **Usa esa IP** en los dispositivos de los jueces

**URLs:**
- Marcador: `http://192.168.43.1:3000`
- Controles: `http://192.168.43.1:3000/judge.html`

---

## ✅ Opción 2: Cloudflare Tunnel (GRATIS, sin firewall)

### Ventajas:
- ✅ Funciona con Fortinet
- ✅ Gratis y sin límites
- ✅ URL pública permanente (opcional)

### Instalación:
1. **Descarga Cloudflare Tunnel**:
   - Windows: https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe
   - Renombra a: `cloudflared.exe`
   - Copia a este directorio

2. **Inicia el servidor Node.js**:
   ```powershell
   npm start
   ```

3. **Inicia Cloudflare Tunnel** (en otra terminal):
   ```powershell
   .\cloudflared.exe tunnel --url http://localhost:3000
   ```

4. **Copia la URL** que te muestra (ejemplo: `https://abc-123.trycloudflare.com`)

5. **Comparte con los jueces**:
   - Marcador: `https://abc-123.trycloudflare.com`
   - Controles: `https://abc-123.trycloudflare.com/judge.html`

---

## ✅ Opción 3: LocalTunnel (Alternativa simple)

### Instalación:
```powershell
npm install -g localtunnel
```

### Uso:
1. **Inicia el servidor**:
   ```powershell
   npm start
   ```

2. **Inicia LocalTunnel** (en otra terminal):
   ```powershell
   lt --port 3000
   ```

3. **Copia la URL** que te da (ejemplo: `https://abc-123.loca.lt`)

---

## ✅ Opción 4: Serveo (Sin instalación)

### Uso:
1. **Inicia el servidor**:
   ```powershell
   npm start
   ```

2. **Crea el túnel SSH** (en otra terminal):
   ```powershell
   ssh -R 80:localhost:3000 serveo.net
   ```

3. **Copia la URL** que te muestra

---

## ✅ Opción 5: Desplegar en la Nube (Permanente)

### Render.com (GRATIS):
1. Sube tu código a GitHub
2. Ve a: https://render.com
3. Conecta tu repositorio
4. Despliega automáticamente
5. Obtienes una URL permanente

### Vercel (GRATIS):
```powershell
npm install -g vercel
vercel
```

---

## 🎯 Recomendación según tu caso:

| Situación | Mejor Opción |
|-----------|--------------|
| **Competencia local (mismo lugar)** | Hotspot de móvil |
| **Jueces remotos + Fortinet** | Cloudflare Tunnel |
| **Uso ocasional** | LocalTunnel |
| **Uso permanente/profesional** | Render.com o Vercel |

---

## 📱 Opción Recomendada: HOTSPOT DE MÓVIL

Para una competencia de powerlifting donde todos están en el mismo lugar:

1. ✅ Activa hotspot en tu móvil
2. ✅ Conecta todos los dispositivos al hotspot
3. ✅ Ejecuta `npm start`
4. ✅ Usa la IP que te muestra
5. ✅ ¡Listo! Sin complicaciones

**Ventajas:**
- Sin configuración
- Sin problemas de firewall
- Funciona offline
- Baja latencia
- Gratis

---

## 🆘 ¿Cuál usar?

**Responde estas preguntas:**
1. ¿Los jueces estarán en el mismo lugar físico que tú? → **Hotspot**
2. ¿Los jueces estarán en ubicaciones remotas? → **Cloudflare Tunnel**
3. ¿Necesitas una URL permanente? → **Render.com**

---

## 📞 Archivos Batch Incluidos

He creado archivos para facilitar el uso:
- `iniciar.bat` - Inicia el servidor Node.js
- `cloudflare.bat` - Inicia Cloudflare Tunnel (después de descargar)
- `localtunnel.bat` - Inicia LocalTunnel (después de instalar)
