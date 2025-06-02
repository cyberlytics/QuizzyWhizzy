const QuestionService = require("../questionService");
const SessionService = require('../../src/services/sessionService');
const Question = require("../models/Question");
const { getQuestionById } = require("./questionService");

class GameService {

    _checkSessionId(sessionId) {
        if (!sessionId) {
            throw new Error("Session Id is required")
        }
    }
    async startGame(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        const question = await QuestionService.getNextQuestion(session.askedQuestions);
        await session.addQuestionToHistory(question.__id);
        await session.updateState('active');

        return question;
    }

    async sendNextQuestion(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        const question = await QuestionService.getNextQuestion(session.askedQuestions);
        await session.addQuestionToHistory(question.__id);
        
        return question;
    }

    async receiveAnswer(sessionId, playerId, answer) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        const question = await QuestionService.getQuestionById(session.activeQuestion.__id);
        await question.validateAnswer(answer);
        await session.addAnswerToQuestion(playerId, answer);
        const evaluation = await question.evaluateAnswer(answer);
    }

    async allPlayersAnswered(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.allAnswered();
    }

    async publishResults(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session;
    }

    // end Game, but keep data available for player retrospective in Frontend
    async endGame(sessionId) {
        this._checkSessionId(sessionId);        
        const session = await SessionService.getByCode(sessionId);
        await session.updateState('ended');
        
        return session;
    }

    async deleteGame(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        await session.delete();
    }
}