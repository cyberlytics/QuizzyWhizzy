const Question = require('../models/Question');
const Session = require('../models/Question')


exports.getNextQuestion = async (sessionId) => {
    const session = await Session.findOne({ code: sessionId });

    const usedQuestionIds = session.askedQuestions.map(q => q.questionId);

    const nextQuestion = await Question.findOne({
        _id: { $nin: usedQuestionIds }
    });

    return nextQuestion;
};

exports.validateAnswer = async (question, answer, playerId) => {

}

exports.getQuestionType = async (questionId) => {
    try {
        const question = await Question.findById(questionId);
        if (!question) {
            throw new Error('Question not found');
        }
        return question.type;
    } catch (err) {
        throw err;
    }
};
