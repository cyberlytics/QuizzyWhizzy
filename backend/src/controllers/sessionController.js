const sessionService = require('../services/sessionService');

exports.createSession = async (request, response) => {
    try {
        const { name } = request.body;
        const result = await sessionService.createSession(name);
        response.json(result);
    } catch (error) {
        response.status(500).json({error: "Session could not be created"})
    }
}