import http from 'http';
import { Server } from 'socket.io';
import app from './http';
import { initSockets } from './sockets';
import { env } from './env';

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Allow all origins for development
    methods: ['GET', 'POST'],
  },
});

initSockets(io);

server.listen(env.PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${env.PORT}`);
});
