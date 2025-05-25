// WebSocket file
// Source: https://www.blackslate.io/articles/real-time-communication-with-nodejs-express-websockets

// Libraries (Express.js and WebSocket)
const express = require('express');
const WebSocket = require('ws');

const app = express();

let sessions = {}; // saving sessions

// TODO: Maybe ErrorHandling?

// add new session to sessions object
function addSession(sessionId) {
    sessions[sessionId] = [];
}

// remove session from sessions object
function removeSession(sessionId) {
    delete sessions[sessionId];
}

// add a player to a session
function addPlayerIdToSession(sessionId, playerId) {
    let session = sessions[sessionId]; // list with playerIds
    session.push(playerId);
}

// remove a player from a session
function removePlayerIdFromSession(sessionId, playerId) {
    let session = sessions[sessionId];
    const index = session.indexOf(playerId);
    session.splice(index, 1);
}

function userConnectionWebSocket(server) {
    const wss = new WebSocket.Server({server});

    wss.on('connection', (ws) => {
        console.log(`User connected!`);

        ws.on('close', () => {
            console.log(`User disconnected!`);
        })
    });
}

module.exports = userConnectionWebSocket;