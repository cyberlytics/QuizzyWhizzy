const Session = require('../models/Session')
const { v4: uuidv4 } = require('uuid');

function generateId() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

exports.createSession = async (playerName) => {
    const sessionId = generateId();
    const playerId = uuidv4()
    
    const session = new Session({
        code: sessionId,
        players: [{ playerId, playerName}]
    })

    await session.save();

    return { sessionId, playerId, playerName };
}

exports.joinSession = async (sessionId, playerName) => {
    const session = await Session.findOne({code: sessionId});

    if (!session) {
        throw new Error('Session not found')
    }

    const playerId = uuidv4();
    session.players.push({playerId, playerName});

    await session.save()

    return { sessionId, playerId, playerName };
}