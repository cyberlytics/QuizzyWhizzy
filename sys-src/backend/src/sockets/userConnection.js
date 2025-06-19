// Socket.io file
// Sources:
// https://socket.io/get-started/chat
// https://socket.io/docs/v3/rooms/


// Libraries (Express.js and WebSocket)
const express = require('express');
// GameService
const GameService = require('../services/gameService');
const gameSvc = new GameService();

const questionAmount = 25;

// Maybe obsolete
let sessions = new Map(); // saving sessions
let playerNames = new Map(); // saving player names

// get player name
function getPlayerName(socket) {
    return playerNames.get(socket);
}

// send list of players to client
function getPlayerList(sessionId) {
    let players = [];
    let session = sessions.get(sessionId);
    for(let [key] of session) {
        players.push(getPlayerName(key));
    }
    return players;
}

// get count of players
function getPlayerCount(sessionId) {
    let session = sessions.get(sessionId);
    return session.size;
}

// add new session to sessions object
function addSession(sessionId) {
    let newSession = new Map();
    sessions.set(sessionId, newSession);
}

// remove session from sessions object
async function removeSession(sessionId) {
    sessions.delete(sessionId);
    await gameSvc.deleteGame(sessionId); // UNTESTED
}

// add a player to a session
function addPlayerToSession(sessionId, playerId, socket) {
    let session = sessions.get(sessionId); // Map with playerIds and sockets
    session.set(socket, playerId);
}

// remove a player from a session
function removePlayerFromSession(sessionId, socket) {
    let session = sessions.get(sessionId);
    session.delete(socket);
}

// WebSocket
function userConnectionWebSocket(io) {
    
    

    // on connect
    io.on('connection', (socket) => {
        let room;
        console.log(`Socket.IO: User connected!`);

        // on join
        socket.on('join', ({sessionId, playerId, playerName}) => {
            socket.join(sessionId)
            socket.playerId = playerId;
            socket.sessionId = sessionId;
            room = sessionId;
            console.log(`Socket.IO: User joined Session ` + sessionId + `!`);

            if(!sessions.has(sessionId)) {
                addSession(sessionId);
                console.log(`Socket.IO: Session ` + sessionId + ` was added!`)
                console.log(`Socket.IO: ` + sessions + `!`);
            }
            addPlayerToSession(sessionId, playerId, socket);
            playerNames.set(socket, playerName);
            console.log(`Socket.IO: Player ` + playerId + ` was added!`)
            console.log(`Socket.IO: ` + sessions + `!`);
            console.log(`Socket.IO: Name of player is ` + playerNames.get(socket) + `!`);

            let players = getPlayerList(room);
            io.to(room).emit('updatePlayerList', players);
            console.log(`Socket.IO: List updated - Room ` + room + `!`);
        });

        socket.on('startGame', async () => {
            // GAME STARTS
            // SEND FIRST QUESTION: gameService Session erstellen / startGame aufrufen. Dann getNextQuestion oder so
            // Spieler mappen
            const sessionId = socket.sessionId;
            if (!sessionId) return;
            let firstQuestion = await gameSvc.startGame(sessionId);
            console.log("firstQuestion: " + Object.keys(firstQuestion));

            io.to(sessionId).emit('question', firstQuestion);
        });

        // players answer the question
        socket.on('answer', async (answer) => {
            // PLAYER SENDS ANSWER TO SERVER
            // RESPONSE: IS ANSWER CORRECT?
            const sessionId = socket.sessionId;
            const playerId = socket.playerId;
            if (!playerId) return;
            if (!sessionId) return;
            console.log("Answer sent to server!" , answer);
            let allPlayersAnswered = await gameSvc.receiveAnswer(sessionId, playerId, answer.answer);
            // wenn true: getResults aufrufen
            if(allPlayersAnswered) {
                let results;
                let levelCount = await gameSvc.getLevelCount(sessionId);
                if(levelCount % questionAmount === 0) {
                    results = await gameSvc.getGameResults(sessionId);
                    io.to(sessionId).emit('finalResults', results);
                } else {
                    results = await gameSvc.getResults(sessionId);
                    io.to(sessionId).emit('results', results);
                }
            }
        });

        // sends next question to players
        socket.on('nextQuestion', async () => {
            // Check allPlayersAnswered erstmal weggelassen, wird ja schon bei answer ueberprueft?
            const sessionId = socket.sessionId;
            if (!sessionId) return;

            console.log("sessionid: " + sessionId);
            let nxtQuestion = await gameSvc.getNextQuestion(sessionId);
            io.to(sessionId).emit('question', nxtQuestion);
        });

        // end of the game, results are shown
        socket.on('endGame', () => {
            const sessionId = socket.sessionId;
            if (!sessionId) return;
            let sess = gameSvc.endGame(sessionId);
            io.to(sessionId).emit('endedSession', sess);
        });

        // host deletes game
        socket.on('deleteGame', () => {
            const sessionId = socket.sessionId;
            if (!sessionId) return;
            removeSession(sessionId);
        });

        // on disconnect
        socket.on('disconnecting', () => {
            console.log(`User disconnecting...`);

            if(room && sessions.has(room)) {
                removePlayerFromSession(room, socket);
                let players = getPlayerList(room);
                io.to(room).emit('updatePlayerList', players);
                playerNames.delete(socket);
                console.log(`Socket.IO: Player removed!`);

                // maybe obsolete
                if(getPlayerCount(room) == 0) {
                    removeSession(room);
                    console.log(`Socket.IO: Session removed!`);
                }
            }
        });
    });
}

// export modules
module.exports = {userConnectionWebSocket, sessions, addSession, removeSession, addPlayerToSession, removePlayerFromSession};