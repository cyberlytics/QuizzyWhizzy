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
    // set session to active and return first question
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
    // get next question for session
    async getNextQuestion(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        const question = await QuestionService.getNextQuestion(session.askedQuestions);
        await session.addQuestionToHistory(question._id);
        return question;
    }

    // handle incoming answers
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
        // handling for questions where all answers are required for comparative evaluation
        if (question.strategy.needsAllAnswers) {
            if (session.allAnswered) {
                var answers = await session.get_answers();
                const evaluation = await question.evaluateAnswer(answers);
                for (const result of evaluation) {
                    await session.updatePoints(result.playerId, result.points, result.isCorrect);
                }
            }
        // handling for questions that can be evaluated seperately
        } else {
            const evaluation = await question.evaluateAnswer(answer);
            console.log("Evaluation: ", evaluation);
            await session.updatePoints(playerId, evaluation.points, evaluation.isCorrect);
        }
        if (session.allAnswered) return true;
        else return false;
    }

    // check in the session object if all answers were received
    async allPlayersAnswered(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.allAnswered;
    }

    // get results of last question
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

    // delete game from database
    async deleteGame(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        await session.delete();
    }

    // get number of iteration the game is currently in
    async getLevelCount(sessionId) {
        this._checkSessionId(sessionId);
        const session = await SessionService.getByCode(sessionId);
        return session.length;
    }
    
    // get the results for each player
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