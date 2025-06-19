const http = require('http');
const app = require('./app');
const cors = require('cors');
const { Server } = require('socket.io');
// WebSocket for user connections
const {userConnectionWebSocket} = require('./sockets/userConnection')

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// HTTP server
const server = http.createServer(app);
const port = 5000;

const io = new Server(server, {
      cors: {
        origin: ["http://localhost:3000/", "http://frontend:3000/"],
        methods: ["GET", "POST"],
      },
    });

userConnectionWebSocket(io);

// Run server
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
module.exports = server;