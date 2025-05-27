const Session = require('../models/Session')
const { v4: uuidv4 } = require('uuid');

function generateId() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
};

exports.createSession = async () => {
    const sessionId = generateId();
    const session = new Session({
        code: sessionId,
        players: [],
        askedQuestions : []
    })

    try {
        await session.save();
    } catch (err) {
        console.error('Session save failed:', err);
        throw err;
    }

    return session;
};

exports.joinSession = async (sessionId, playerName, playerStatus) => {
    const session = await Session.findOne({code: sessionId});
    const VALID_STATES = Session.schema.path('players.status').enumValues;

    if (!playerStatus) {
        playerStatus = 'player';
    }

    if (!VALID_STATES.includes(playerStatus)){
        throw new Error('Invalid player status');
    }

    if (!session) {
        throw new Error('Session not found')
    }

    if (!playerName || typeof playerName !== 'string') {
        throw new Error('Invalid player name');
    }

    if (session.players.some(p => p.name === playerName)) {
        throw new Error('Username is already in use');
    }
    
    const playerId = uuidv4();
    session.players.push({playerId, name: playerName, points: 0 });

    await session.save()

    return { sessionId, playerId, playerName };
};

exports.updateSessionState = async (sessionId, state) => {
    const session = await Session.findOne({code: sessionId})
    if (!session) {
        throw new Error('Session not found')
    }

    if (session.players.length === 0 && state == 'active') {
        throw new Error('Empty session cannot be started')
    }

    if (session.status == 'active' && state == 'waiting'){
        throw new Error('Cannot reset running session to waiting')
    }

    const VALID_STATES = Session.schema.path('status').enumValues;


    if (!VALID_STATES.includes(state)) {
        throw new Error('Invalid session state');
    }

    session.status = state;

    await session.save();

    return session;
};

exports.deleteSession = async (sessionId) => {
    const result = await Session.deleteOne({ code: sessionId });

    if (result.deletedCount === 0) {
        throw new Error('Session not found');
    }

    return true;
};

exports.deleteFinishedSessions = async () => {
    const thirtyMinutes = new Date(Date.now() - 30 * 60 * 1000);

    const result = await Session.deleteMany({
        status: 'ended',
        updatedAt: { $lt: thirtyMinutes }
    });

    return result.deletedCount;
};

exports.addQuestionToHistory = async (sessionId, questionId) => {
    const session = await Session.findOne({code: sessionId});
    if (!session) {
        throw new Error('Session not found')
    }

    session.askedQuestions.push({ questionId, answers: [] });
    await session.save();
    return true;
};

exports.addAnswerToQuestion = async (sessionId, questionId, playerId, answer) => {
    const session = await Session.findOne({code: sessionId});
    if (!session) {
        throw new Error('Session not found')
    }

    const askedQuestion = session.askedQuestions.find(q => q.questionId.toString() === questionId);
    if (!askedQuestion) {
        throw new Error('Question not in history');
    }

    askedQuestion.answers.push({
        playerId,
        answer,
        isCorrect: false,
        points: 0
    });

    await session.save();
    return true;
};