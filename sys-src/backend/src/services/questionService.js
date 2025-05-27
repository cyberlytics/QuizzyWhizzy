const Question = require('../models/Question');
const Session = require('../models/Session')


// strategys
const multipleChoice = require('../strategies/multipleChoiceHandler');

const strategies = [multipleChoice];


exports.getNextQuestion = async (sessionId) => {
    if (!sessionId) {
        throw new Error('Session ID is required');
    }
    const session = await Session.findOne({ code: sessionId });
    const sessions = await Session.find({});
    console.log("Das sind sessions: ", sessions);
    const quest = await Question.find({});
    console.log("Das sind die Questions: ", quest);
    if (!session) {
        throw new Error('Session not found');
    }

    const usedQuestionIds = session.askedQuestions?.map(q => q.questionId) || [];

    const nextQuestion = await Question.findOne({
        _id: { $nin: usedQuestionIds }
    });

    return nextQuestion;
};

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

// strategy controllers
exports.validateAnswer = (question, answer) => {
    const strategy = strategies.find(s => s.type === question.type);

    if (!strategy) {
        throw new Error(`No strategy for question type: ${question.type}`);
    }
    return strategy.validate(question, answer);
};

exports.evaluateAnswer = (question, answer) => {
    const strategy = strategies.find(s => s.type === question.type);

    if (!strategy) {
        throw new Error(`No strategy for question type: ${question.type}`);
    }
    return strategy.evaluate(question, answer);
}