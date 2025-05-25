const Session = require('../models/Session')
const { v4: uuidv4 } = require('uuid');

function generateId() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

exports.createSession = async (playerName) => {
    const sessionId = generateId();
    const playerId = uuidv4()
    if (!playerName || typeof playerName !== 'string') throw new Error('Invalid player name');
    const session = new Session({
        code: sessionId,
        players: [{ playerId,  name: playerName,  points: 0 }]
    })

    try {
        await session.save();
    } catch (err) {
        console.error('Session save failed:', err);
        throw err;
    }

    return { sessionId, playerId, playerName };
}

exports.joinSession = async (sessionId, playerName) => {
    const session = await Session.findOne({code: sessionId});

    if (!session) {
        throw new Error('Session not found')
    }

    const playerId = uuidv4();
    session.players.push({playerId, name: playerName, points: 0 });

    await session.save()

    return { sessionId, playerId, playerName };
}