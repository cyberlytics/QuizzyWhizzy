const {userConnectionWebSocket, sessions, addSession, removeSession, addPlayerToSession, removePlayerFromSession} = require('../../src/sockets/userConnection');

// SOURCE: https://socket.io/docs/v4/testing/

// Express, Socket.io Client and HTTP Server
const ioc = require('socket.io-client');
const {createServer} = require('node:http');
const express = require("express");

let httpServer, clientSocket, serverURL;

// Preparations (creating HTTP server)
beforeAll((done) => {
    const app = express();
    httpServer = createServer(app);
    userConnectionWebSocket(httpServer);
    httpServer.listen(5000, () => {
        serverURL = 'http://localhost:5000';
        done();
    });
});

// Closes all connections/servers
afterAll((done) => {
    clientSocket.disconnect();
    httpServer.close(done);
});

// TESTS

test('One player joins, PlayerList gets updated', (done) => {
    clientSocket = ioc(serverURL);

    // Client connects
    clientSocket.on('connect', () => {
        clientSocket.emit('join', {sessionId: '12345', playerId: '1w2e3r', playerName: 'TestPlayer1'});
    });

    // Client receives new PlayerList
    clientSocket.on('updatePlayerList', (playerList) => {
        try {
            expect(playerList).toEqual(['TestPlayer1']);
            done();
        } catch (err) {
            done(err);
        }
    });
});

// Maybe obsolete
/*
test('add session', () => {
    addSession(1234);
    let sessions_addSession = {1234: []};
    expect(sessions).toBe(sessions_addSession);
});
*/