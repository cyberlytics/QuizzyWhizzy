const questionService = require("../questionService");
const SessionService = require('../../src/services/sessionService');

exports.startGame = async (sessionId, userId) => {
    const session = await SessionService.getByCode(sessionId);
    await session.updateState('active');
    // send question to players
};
// loadQuestion

// on answer received

// all answered or timer stopped ?
// if yes -> publish results

// wait for host input to move on to next question

// repeat