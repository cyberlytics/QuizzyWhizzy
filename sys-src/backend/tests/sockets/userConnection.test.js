const {userConnectionWebSocket, sessions, addSession, removeSession, addPlayerToSession, removePlayerFromSession} = require('../../src/sockets/userConnection');

// SOURCE: https://socket.io/docs/v4/testing/

// Express, Socket.io Client and HTTP Server
const ioc = require('socket.io-client');
const {createServer} = require('node:http');
const express = require("express");

let httpServer, serverURL;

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
    httpServer.close(done);
});

// TESTS

test('One player joins, PlayerList gets updated', (done) => {
    let clientSocket1 = ioc(serverURL);

    const sessionIdTest = '12345';
    const playerIdTest = '1w2e3r';
    const playerNameTest = 'TestPlayer1';

    // Client connects
    clientSocket1.on('connect', () => {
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
            done();
        } catch (err) {
            clientSocket1.disconnect();
            done(err);
        }
    });
});

test('Two players join, one leaves again, PlayerList gets updated', (done) => {
    let clientSocket1 = ioc(serverURL);
    let clientSocket2 = ioc(serverURL);

    const sessionIdTest = '12345';
    const playerId1Test = '1w2e3r';
    const playerName1Test = 'TestPlayer1';
    const playerId2Test = '2e3r4t';
    const playerName2Test = 'TestPlayer2';

    // mitzaehlen, wie oft die PlayerList aktualisiert wird
    let playerList1UpdateCount = 0;
    let playerList2UpdateCount = 0;

    // Speichern der verschiedenen PlayerLists
    let client1Lists = new Map();
    let client2Lists = new Map();

    function updatePlayerListFunc(plst, clientNr) {
        try {
            // PlayerList zur Map hinzufuegen
            if(clientNr === 1) {
                client1Lists.set(playerList1UpdateCount, plst);
                playerList1UpdateCount++;
            } else if(clientNr === 2) {
                client2Lists.set(playerList2UpdateCount, plst);
                playerList2UpdateCount++;
            }

            // wenn playerList bei Client 1 zweimal aktualisiert wurde: Client 1 Disconnect
            // wenn playerList bei Client 1 und 2 je zweimal aktualisiert wurde: playerLists mit Soll vergleichen
            if(playerList1UpdateCount > 1 && playerList2UpdateCount > 1) {
                const cl1lst1 = client1Lists.get(0);
                const cl1lst2 = client1Lists.get(1);
                const cl2lst1 = client2Lists.get(0);
                const cl2lst2 = client2Lists.get(1);
                expect(cl1lst1).toEqual([playerName1Test]);
                expect(cl1lst2).toEqual([playerName1Test, playerName2Test]);
                expect(cl2lst1).toEqual([playerName1Test, playerName2Test]);
                expect(cl2lst2).toEqual([playerName2Test]);
                clientSocket2.disconnect();
                done();
            } else if(playerList1UpdateCount === 2) {
                clientSocket1.disconnect();
            }
        } catch (err) {
            clientSocket1.disconnect();
            clientSocket2.disconnect();
            done(err);
        }
    }

    // Client 1 connect event
    clientSocket1.on('connect', () => {
        clientSocket1.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId1Test,
            playerName: playerName1Test
        });
    });

    // Client 2 connect event
    clientSocket2.on('connect', () => {
        clientSocket2.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId2Test,
            playerName: playerName2Test
        });
    });

    // Client 1 receives new PlayerList
    clientSocket1.on('updatePlayerList', (playerList) => {
        updatePlayerListFunc(playerList, 1);
    });

    // Client 2 receives new PlayerList
    clientSocket2.on('updatePlayerList', (playerList) => {
        updatePlayerListFunc(playerList, 2);
    });
});

test('Two players join, game is started, first question is returned', (done) => {
    let clientSocket1 = ioc(serverURL);
    let clientSocket2 = ioc(serverURL);

    const sessionIdTest = '12345';
    const playerId1Test = '1w2e3r';
    const playerName1Test = 'TestPlayer1';
    const playerId2Test = '2e3r4t';
    const playerName2Test = 'TestPlayer2';

    // mitzaehlen, wie oft die PlayerList aktualisiert wird
    let playerListUpdateCount = 0;

    // Variablen, die aktualisiert werden, wenn Frage ankommt
    let questionReceivedClient1 = false;
    let questionReceivedClient2 = false;

    // TODO: GameService initialisieren

    function startGameFunc() {
        try {
            if(playerListUpdateCount > 2) {
                clientSocket1.emit('startGame');
            }
        } catch (err) {
            clientSocket1.disconnect();
            clientSocket2.disconnect();
            done(err);
        }
    }

    function checkForQuestion() {
        if(questionReceivedClient1 && questionReceivedClient2) {
            expect(questionReceivedClient1).toBe(true);
            expect(questionReceivedClient2).toBe(true);
            clientSocket1.disconnect();
            clientSocket2.disconnect();
            done();
        }
    }

    // Client 1 connect event
    clientSocket1.on('connect', () => {
        clientSocket1.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId1Test,
            playerName: playerName1Test
        });
    });

    // Client 2 connect event
    clientSocket2.on('connect', () => {
        clientSocket2.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId2Test,
            playerName: playerName2Test
        });
    });

    // Client 1 receives new PlayerList
    clientSocket1.on('updatePlayerList', (playerList) => {
        playerListUpdateCount++;
        startGameFunc();
    });

    // Client 2 receives new PlayerList
    clientSocket2.on('updatePlayerList', (playerList) => {
        playerListUpdateCount++;
        startGameFunc();
    });

    // Client 1 receives first question
    clientSocket2.on('question', (question) => {
        questionReceivedClient1 = true;
        checkForQuestion();
    });

    // Client 2 receives first question
    clientSocket2.on('question', (question) => {
        questionReceivedClient2 = true;
        checkForQuestion();
    });
});

test('Two players start a game and answer the first question. Results are returned', (done) => {
    let clientSocket1 = ioc(serverURL);
    let clientSocket2 = ioc(serverURL);

    const sessionIdTest = '12345';
    const playerId1Test = '1w2e3r';
    const playerName1Test = 'TestPlayer1';
    const playerId2Test = '2e3r4t';
    const playerName2Test = 'TestPlayer2';

    // mitzaehlen, wie oft die PlayerList aktualisiert wird
    let playerListUpdateCount = 0;

    // Variablen, die aktualisiert werden, wenn Frage ankommt
    let resultsReceivedClient1 = false;
    let resultsReceivedClient2 = false;

    // TODO: GameService initialisieren

    function startGameFunc() {
        try {
            if(playerListUpdateCount > 2) {
                clientSocket1.emit('startGame');
            }
        } catch (err) {
            clientSocket1.disconnect();
            clientSocket2.disconnect();
            done(err);
        }
    }

    function checkForResult() {
        if(resultsReceivedClient1 && resultsReceivedClient2) {
            expect(resultsReceivedClient1).toBe(true);
            expect(resultsReceivedClient2).toBe(true);
            clientSocket1.disconnect();
            clientSocket2.disconnect();
            done();
        }
    }

    // Client 1 connect event
    clientSocket1.on('connect', () => {
        clientSocket1.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId1Test,
            playerName: playerName1Test
        });
    });

    // Client 2 connect event
    clientSocket2.on('connect', () => {
        clientSocket2.emit('join', {
            sessionId: sessionIdTest,
            playerId: playerId2Test,
            playerName: playerName2Test
        });
    });

    // Client 1 receives new PlayerList
    clientSocket1.on('updatePlayerList', (playerList) => {
        playerListUpdateCount++;
        startGameFunc();
    });

    // Client 2 receives new PlayerList
    clientSocket2.on('updatePlayerList', (playerList) => {
        playerListUpdateCount++;
        startGameFunc();
    });

    const testAnswer1 = {
        answer: 'testAnswer1'
    };

    const testAnswer2 = {
        answer: 'testAnswer2'
    };

    // Client 1 receives first question
    clientSocket2.on('question', (question) => {
        clientSocket2.emit('answer', testAnswer1);
    });

    // Client 2 receives first question
    clientSocket2.on('question', (question) => {
        clientSocket2.emit('answer', testAnswer2);
    });

    // Client 1 receives first results
    clientSocket2.on('result', (question) => {
        resultsReceivedClient1 = true;
        checkForResult();
    });

    // Client 2 receives first results
    clientSocket2.on('result', (question) => {
        resultsReceivedClient2 = true;
        checkForResult();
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