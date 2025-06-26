// Socket.io file
// Sources:
// https://socket.io/get-started/chat
// https://socket.io/docs/v3/rooms/

// GameService
const GameService = require('../services/gameService');
const gameSvc = new GameService();

const questionAmount = 25;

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
            // add player to room and initialize meta data
            socket.join(sessionId)
            socket.playerId = playerId;
            socket.sessionId = sessionId;
            room = sessionId;
            console.log(`Socket.IO: User joined Session ` + sessionId + `!`);

            // add session to map if not added yet
            if(!sessions.has(sessionId)) {
                addSession(sessionId);
                console.log(`Socket.IO: Session ` + sessionId + ` was added!`)
                console.log(`Socket.IO: ` + sessions + `!`);
            }

            // add player to corresponding session map and save his name
            addPlayerToSession(sessionId, playerId, socket);
            playerNames.set(socket, playerName);
            console.log(`Socket.IO: Player ` + playerId + ` was added!`)
            console.log(`Socket.IO: ` + sessions + `!`);
            console.log(`Socket.IO: Name of player is ` + playerNames.get(socket) + `!`);

            // send updated player list
            let players = getPlayerList(room);
            io.to(room).emit('updatePlayerList', players);
            console.log(`Socket.IO: List updated - Room ` + room + `!`);
        });

        socket.on('startGame', async () => {
            // Game starts
            const sessionId = socket.sessionId;
            if (!sessionId) return;
            // Get first question and send it to the room
            let firstQuestion = await gameSvc.startGame(sessionId);
            console.log("firstQuestion: " + Object.keys(firstQuestion));

            io.to(sessionId).emit('question', firstQuestion);
        });

        // players answer the question
        socket.on('answer', async (answer) => {
            // PLayer sends answer to server
            // Response: Is answer correct?
            const sessionId = socket.sessionId;
            const playerId = socket.playerId;
            if (!playerId) return;
            if (!sessionId) return;
            console.log("Answer sent to server!" , answer);
            let allPlayersAnswered = await gameSvc.receiveAnswer(sessionId, playerId, answer.answer);
            // if true: getResults
            if(allPlayersAnswered) {
                let results;
                let levelCount = await gameSvc.getLevelCount(sessionId);
                // when last question: sending final game results
                if(levelCount % questionAmount === 0) {
                    results = await gameSvc.getGameResults(sessionId);
                    console.log("25 questions reached");
                    io.to(sessionId).emit('finalResults', results);
                } else {
                    results = await gameSvc.getResults(sessionId);
                    io.to(sessionId).emit('results', results);
                }
            }
        });

        // sends next question to players
        socket.on('nextQuestion', async () => {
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
                // remove player from session map
                removePlayerFromSession(room, socket);
                let players = getPlayerList(room);
                io.to(room).emit('updatePlayerList', players);
                playerNames.delete(socket);
                console.log(`Socket.IO: Player removed!`);

                // if session map empty: remove session from map
                if(getPlayerCount(room) === 0) {
                    removeSession(room);
                    console.log(`Socket.IO: Session removed!`);
                }
            }
        });
    });
}

// export modules
module.exports = {userConnectionWebSocket, sessions, addSession, removeSession, addPlayerToSession, removePlayerFromSession};