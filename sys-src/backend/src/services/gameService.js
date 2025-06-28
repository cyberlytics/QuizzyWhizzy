const QuestionService = require("./questionService");
const SessionService = require('../../src/services/sessionService');
const Question = require("../models/Question");
//const { getQuestionById } = require("./questionService");

class GameService {

    _checkSessionId(sessionId) {
        if (!sessionId) {
            throw new Error("Session Id is required")
        }
    }
    async startGame(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        console.log("Session: "+session);
        const question = await QuestionService.getNextQuestion(session.askedQuestions);
        
        
        await session.addQuestionToHistory(question._id);
        await session.updateState('active');
        
        console.log("Question: "+Object.keys(question));
        return question;
    }

    async getNextQuestion(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        const question = await QuestionService.getNextQuestion(session.askedQuestions);
        await session.addQuestionToHistory(question._id);
        console.log("Question: "+Object.keys(question));
        return question;
    }


    async receiveAnswer(sessionId, playerId, answer) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        if (!session.activeQuestion) {
            throw new Error(`No Active Question`);
        }
        const question = await QuestionService.getQuestionById(session.activeQuestion.questionId);
        /*if (!await question.validateAnswer(answer)) {
            throw new Error(`Invalid answer returned`);
        }*/
        await session.addAnswerToQuestion(playerId, answer);
        
        if (question.strategy.needsAllAnswers) {
            if (session.allAnswered) {
                var answers = await session.get_answers();
                const evaluation = await question.evaluateAnswer(answers);
                for (const result of evaluation) {
                    await session.updatePoints(result.playerId, result.points, result.isCorrect);
                }
            }
        } else {
            const evaluation = await question.evaluateAnswer(answer);
            console.log("Evaluation: ", evaluation);
            await session.updatePoints(playerId, evaluation.points, evaluation.isCorrect);
        }
        if (session.allAnswered) return true;
        else return false;
    }

    async allPlayersAnswered(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.allAnswered;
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
        return session.length;
    }

    async getGameResults(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.players;
    }


    async getPlayerNames(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.player_names;
    }

    async removePlayer(sessionId, playerId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        session.removePlayer(playerId);
    }
}

module.exports = GameService;