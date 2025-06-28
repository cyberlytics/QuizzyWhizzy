const {userConnectionWebSocket} = require('../../src/sockets/userConnection');

// SOURCE: https://socket.io/docs/v4/testing/

// Express, Socket.io Client and HTTP Server
const ioc = require('socket.io-client');
const { Server } = require('socket.io');
const {createServer} = require('node:http');
const express = require("express");

// Session Service (create new sessions)
const SessionService = require("../../src/services/sessionService");

let httpServer, serverURL, io;

// Preparations (creating HTTP server, establishing MongoDB connection)
require('dotenv').config();
const mongoose = require('../../src/mongooseClient');


const { MongoMemoryServer } = require('mongodb-memory-server');
let mongo;
beforeAll(async () => {
    // Setup HTTP and Socket.IO Server
    const app = express();
    httpServer = createServer(app);
    io = new Server(httpServer);
    userConnectionWebSocket(io);
    httpServer.listen(5000, () => {
        serverURL = 'http://localhost:5000';
    });

    // Establish MongoDB connection
    mongo = await MongoMemoryServer.create();
    const uri = mongo.getUri();
    mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
        .then(() => console.log('MongoDB connected'))
        .catch((err) => console.error('MongoDB Error:', err));

}, 20000);

// Closes all connections/servers
afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await mongo.stop();
    io.close();
    httpServer.close();
}, 20000);

// Functions to create or join sessions (Post Requests)
async function createSession(username) {
    let newSession = await SessionService.createNew();
    let sessionPlayerJoined = await newSession.join(username, 'host');
    await newSession.save();
    return sessionPlayerJoined;
}

async function joinSession(sessionId, username) {
    let selectedSession = await SessionService.getByCode(sessionId);
    let sessionPlayerJoined = await selectedSession.join(username);
    await selectedSession.save();
    return sessionPlayerJoined;
}




// TESTS

test('One player joins, PlayerList gets updated', async () => {
    let clientSocket1 = ioc(serverURL);

    let sessionIdTest;
    let playerIdTest;
    const playerNameTest = 'TestPlayer1';

    // Client connects
    clientSocket1.on('connect', async () => {
        let newSession;

        // create new session
        try {
            newSession = await createSession(playerNameTest);
            sessionIdTest = newSession.sessionId;
            playerIdTest = newSession.playerId;
        } catch (err) {
            console.log(err.toString());
            clientSocket1.disconnect();
        }

        clientSocket1.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerIdTest,
            playerName: playerNameTest
        });
    });

    // Client receives new PlayerList
    clientSocket1.on('updatePlayerList', (playerList) => {
        try {
            expect(playerList).toEqual([playerNameTest]);
            clientSocket1.disconnect();
        } catch (err) {
            clientSocket1.disconnect();
            console.log(err.toString());
        }
    });
});

test('Two players join, PlayerList gets updated', async () => {
    let clientSocket1 = ioc(serverURL);
    let clientSocket2 = ioc(serverURL, { autoConnect: false });

    let sessionIdTest;
    let playerId1Test;
    let playerId2Test;
    let firstPlayerListReceived = false;

    const playerName1Test = 'TestPlayer1';
    const playerName2Test = 'TestPlayer2';

    // count how often PlayerList is updated
    let playerList1UpdateCount = 0;
    let playerList2UpdateCount = 0;

    // Saving the different playerLists
    let client1Lists = new Map();
    let client2Lists = new Map();

    function updatePlayerListFunc(plst, clientNr) {
        try {
            // add PlayerList to Map
            if(clientNr === 1) {
                client1Lists.set(playerList1UpdateCount, plst);
                playerList1UpdateCount++;
            } else if(clientNr === 2) {
                client2Lists.set(playerList2UpdateCount, plst);
                playerList2UpdateCount++;
            }

            // if playerList of Client 1 updated twice: Client 1 Disconnect
            // if playerList of Client 1 and 2 both updated twice: compare playerLists with expected values
            if(playerList1UpdateCount > 1 && playerList2UpdateCount > 0) {
                const cl1lst1 = client1Lists.get(0);
                const cl1lst2 = client1Lists.get(1);
                const cl2lst1 = client2Lists.get(0);
                expect(cl1lst1).toEqual([playerName1Test]);
                expect(cl1lst2).toEqual([playerName1Test, playerName2Test]);
                expect(cl2lst1).toEqual([playerName1Test, playerName2Test]);
                clientSocket1.disconnect();
                clientSocket2.disconnect();
            }
        } catch (err) {
            console.log(err.toString());
            clientSocket1.disconnect();
            clientSocket2.disconnect();
        }
    }

    // Client 1 connect event
    clientSocket1.on('connect', async () => {
        let newSession;

        // create new session
        try {
            newSession = await createSession(playerName1Test);
            sessionIdTest = newSession.sessionId;
            playerId1Test = newSession.playerId;
        } catch (err) {
            console.log(err.toString());
            clientSocket1.disconnect();
        }

        clientSocket1.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId1Test,
            playerName: playerName1Test
        });
    });

    // Client 2 connect event
    clientSocket2.on('connect', async () => {
        let newSession;

        // join session
        try {
            newSession = await joinSession(sessionIdTest, playerName2Test);
            playerId2Test = newSession.playerId;
        } catch (err) {
            console.log(err.toString());
            clientSocket1.disconnect();
            clientSocket2.disconnect();
        }

        clientSocket2.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId2Test,
            playerName: playerName2Test
        });
    });

    // Client 1 receives new PlayerList
    clientSocket1.on('updatePlayerList', (playerList) => {
        updatePlayerListFunc(playerList, 1);
        if(!firstPlayerListReceived) {
            clientSocket2.connect();
            firstPlayerListReceived = true;
        }
    });

    // Client 2 receives new PlayerList
    clientSocket2.on('updatePlayerList', (playerList) => {
        updatePlayerListFunc(playerList, 2);
    });
});
