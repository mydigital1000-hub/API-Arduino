require('dotenv').config();

const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

// Middlewares
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    name: "IoT LED Control API",
    version: "2.0",
    status: "Running"
  });
});

// Importar rotas
const ledRoutes = require('./routes/ledRoutes')(io);
app.use('/led', ledRoutes);

// WebSocket
io.on('connection', (socket) => {
  console.log(`🔌 Novo dispositivo conectado: ${socket.id}`);

  const ledService = require('./services/ledService');
  socket.emit('statusUpdate', ledService.getStatus());

  socket.on('disconnect', () => {
    console.log(`❌ Dispositivo desconectado: ${socket.id}`);
  });
});

// Tratamento de erro global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Erro interno no servidor",
    message: err.message
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 API rodando na porta ${PORT}`);
});
