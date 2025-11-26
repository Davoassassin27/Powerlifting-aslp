const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let lights = {
  left: 'white',
  center: 'white',
  right: 'white'
};

io.on('connection', (socket) => {
  console.log('Cliente conectado');
  
  socket.emit('initialState', lights);
  
  socket.on('updateLight', (data) => {
    const { position, color } = data;
    if (lights.hasOwnProperty(position)) {
      lights[position] = color;
      io.emit('lightChanged', { position, color });
    }
  });
  
  socket.on('reset', () => {
    lights = {
      left: 'white',
      center: 'white',
      right: 'white'
    };
    io.emit('resetLights', lights);
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado');
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, '0.0.0.0', () => {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  let localIP = 'localhost';

  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        localIP = iface.address;
        break;
      }
    }
    if (localIP !== 'localhost') break;
  }

  console.log(`Servidor corriendo en:`);
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log(`  Red:     http://${localIP}:${PORT}`);
  console.log(`\nPara control de jueces: http://${localIP}:${PORT}/judge.html`);
});
