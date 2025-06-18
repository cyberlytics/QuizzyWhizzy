const SessionService = require('../services/sessionService');

exports.createSession = async (request, response) => {
    try {
        const { name } = request.body;
        const session = await SessionService.createNew();
        const playerId = await session.join(name, 'host');
        await session.save();
        response.json(playerId);
    } catch (error) {
        response.status(500).json({error: "Session could not be created"})
    }
}

exports.joinSession = async (request, response) => {
    try {
        const { sessionId, name } = request.body;
        const session = await SessionService.getByCode(sessionId);
        const playerId = await session.join(name, 'player');
        response.json(playerId)
    } catch (error) {
        response.status(500).json({error: "Could not join session"})
    }
}