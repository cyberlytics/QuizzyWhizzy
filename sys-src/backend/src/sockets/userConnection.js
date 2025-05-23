// WebSocket file
// Source: https://www.blackslate.io/articles/real-time-communication-with-nodejs-express-websockets

// Libraries (Express.js and WebSocket)
const express = require('express');
const WebSocket = require('ws');

// const app = express();

function userConnectionWebSocket(server) {
    const wss = new WebSocket.Server({server});

    wss.on('connection', (ws) => {
        // console.log(`User connected!`);

        ws.on('close', () => {
            // console.log(`User disconnected!`);
        })
    });
}

module.exports = userConnectionWebSocket;