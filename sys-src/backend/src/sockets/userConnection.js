// Socket.io file
// Sources:
// https://socket.io/get-started/chat
// https://socket.io/docs/v3/rooms/

// GameService
const GameService = require('../services/gameService');
const gameSvc = new GameService();

const questionAmount = 25;

// WebSocket
function userConnectionWebSocket(io) {

    // on connect
    io.on('connection', (socket) => {
        let room;
        console.log(`Socket.IO: User connected!`);

        // on join
        socket.on('join', async ({sessionId, playerId}) => {
            // add player to room and initialize meta data
            socket.join(sessionId)
            socket.playerId = playerId;
            socket.sessionId = sessionId;
            console.log("sessionid: ", sessionId);
            console.log(`Socket.IO: Player ` + playerId + ` was added!`)

            // send updated player list
            let players = await gameSvc.getPlayerNames(sessionId);
            console.log("Players: ", players);
            io.to(sessionId).emit('updatePlayerList', players);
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
                    var question_results = await gameSvc.getResults(sessionId);
                    results = await gameSvc.getGameResults(sessionId);
                    console.log("25 questions reached");
                    question_results = await gameSvc.getResults(sessionId);
                    io.to(sessionId).emit('finalResults', results);
                    io.to(sessionId).emit('results', question_results);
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
            console.log("Next Question:", nxtQuestion);
            io.to(sessionId).emit('question', nxtQuestion);
        });

        // navigate all player to result page
        socket.on('resultPage', () => {
            const sessionId = socket.sessionId;
            io.to(sessionId).emit('resultPage'); 
        });

        // navigate all player to result page
        socket.on('homePage', () => {
            const sessionId = socket.sessionId;
            io.to(sessionId).emit('homePage'); 
        });

        // host deletes game
        socket.on('deleteGame', () => {
            const sessionId = socket.sessionId;
            if (!sessionId) return;
        });

        // on disconnect
        socket.on('disconnecting', async () => {
            const sessionId = socket.sessionId;
            const playerId = socket.playerId;
            if (!sessionId || !playerId) return;
        
            console.log(`Socket.IO: ${playerId} disconnected...`);
        
            setTimeout(async () => {
                const socketsInRoom = io.sockets.adapter.rooms.get(sessionId) || new Set();
                const isStillConnected = Array.from(socketsInRoom).some((id) => id === socket.id);
                // if player is disconnected over longer period of time, assume he left the game
                if (!isStillConnected) {
                    await gameSvc.removePlayer(sessionId, playerId);
                    const players = await gameSvc.getPlayerNames(sessionId);
                    io.to(sessionId).emit('updatePlayerList', players);
                }
            }, 2000); // wait 2 seconds
        });
    });
}

// export modules
module.exports = {userConnectionWebSocket};