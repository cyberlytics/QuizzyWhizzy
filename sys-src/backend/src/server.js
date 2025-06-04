const http = require('http');
const app = require('./app');

// WebSocket for user connections
const {userConnectionWebSocket} = require('./sockets/userConnection')

// HTTP server
const server = http.createServer(app);
const port = 5000;

userConnectionWebSocket(server);

// Run server
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});