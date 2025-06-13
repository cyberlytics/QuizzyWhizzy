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

    async getNextQuestion(sessionId) {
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
        if (!await question.validateAnswer(answer)) {
            throw new Error(`Invalid answer returned`);
        }
        await session.addAnswerToQuestion(playerId, answer);
        
        if (question.strategy.needsAllAnswers()) {
            if (session.allAnswered()) {
                const evaluation = question.evaluateAnswer(session.get_answers());
                // we need to return a list of {playerId: '', points: ''} in case of a group evaluation
                for (const result of evaluation) {
                    await session.updatePoints(result.playerId, result.points);
                }
            }
        } else {
            const evaluation = await question.evaluateAnswer(answer);
            session.updatePoints(playerId, evaluation);
        }
        if (session.allAnswered()) return true;
        else return false;
    }

    async allPlayersAnswered(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.allAnswered();
    }

    async getResults(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.get_answers();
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

    async getLevelCount(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.length();
    }

    async getGameResults(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.players();
    }
}