// WebSocket file
// Source: https://www.blackslate.io/articles/real-time-communication-with-nodejs-express-websockets

// Libraries (Express.js and WebSocket)
const express = require('express');
const WebSocket = require('ws');

const app = express();

let sessions = {}; // saving sessions
let playerNames = {}; // saving player names

// TODO: Maybe ErrorHandling?

// TODO: Directly include Session API?

// get player name
function getPlayerName(socket) {
    return playerNames[socket];
}

// send list of players to client
function sendPlayerList(sessionId) {
    let players = [];
    for(let i = 0; i < Object.keys(sessions[sessionId]).length; i++) {
        players.push(getPlayerName(sessions[sessionId][i]));
    }
    for(let j = 0; j < Object.keys(sessions[sessionId]).length; j++) {
        let socket = sessions[sessionId][j];
        socket.send(JSON.stringify({event: 'playerList', players}));
    }
}

function getPlayerCount(sessionId) {
    return Object.keys(sessions[sessionId]).length;
}

// add new session to sessions object
function addSession(sessionId) {
    sessions[sessionId] = {};
}

// remove session from sessions object
function removeSession(sessionId) {
    delete sessions[sessionId];
}

// add a player to a session
function addPlayerToSession(sessionId, playerId, socket) {
    let session = sessions[sessionId]; // object with playerIds and sockets
    session[socket] = playerId;
}

// remove a player from a session
function removePlayerFromSession(sessionId, socket) {
    let session = sessions[sessionId];
    const index = session.indexOf(socket);
    session.splice(index, 1);
}

function userConnectionWebSocket(server) {
    const wss = new WebSocket.Server({server});

    wss.on('connection', (ws) => {
        let room;
        console.log(`User connected!`);

        ws.on('message', (message) => {
            console.log(`Message received!`);

            let msg = JSON.parse(message);
            if(msg.event == 'create') {
                addSession(msg.sessionId);
            }
            if (msg.event == 'create' || msg.event == 'join') {
                addPlayerToSession(msg.sessionId, msg.playerId, ws);
                room = msg.sessionId;
                playerNames[ws] = msg.playerName;
                sendPlayerList(room);
            }
        });

        ws.on('close', () => {
            console.log(`User disconnected!`);

            removePlayerFromSession(room, ws)
            sendPlayerList(room);
            delete playerNames[ws];

            if(getPlayerCount(room) == 0) {
                removeSession(room);
            }
        });
    });
}

module.exports = {userConnectionWebSocket, sessions, addSession, removeSession, addPlayerToSession, removePlayerFromSession};