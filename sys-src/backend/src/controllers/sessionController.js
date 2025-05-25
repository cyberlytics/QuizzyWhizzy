const sessionService = require('../services/sessionService');

exports.createSession = async (request, response) => {
    try {
        const { name } = request.body;
        const session = await sessionService.createSession();
        const player = await sessionService.joinSession(session.code, name, 'host');
        response.json(player);
    } catch (error) {
        response.status(500).json({error: "Session could not be created"})
    }
}

exports.joinSession = async (request, response) => {
    try {
        const { sessionId, name } = request.body;
        const result = await sessionService.joinSession(sessionId, name)
        response.json(result)
    } catch (error) {
        response.status(500).json({error: "Could not join session"})
    }
}