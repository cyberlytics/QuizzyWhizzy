const Question = require('../models/Question');
const Session = require('../models/Session')
const multipleChoice = require('../strategies/multipleChoiceHandler');

const strategies = [multipleChoice];

class QuestionService {

    constructor(data){
        this.mongoose_question = data;
        this.strategy = strategies.find(s => s.type === data.type);
        if (!this.strategy) {
            throw new Error(`No strategy for question type: ${question.type}`);
        }
    }

    static async getQuestionById(QuestionId) {
        const question = await Question.findById({ questionId });
        if (!question) {
            throw new Error('Question not found');
        }
        return new QuestionService(question);
    }

    static async getNextQuestion(askedQuestions) {
        const usedQuestionIds = Array.isArray(askedQuestions) ? askedQuestions.map(q => q.questionId) : [];

        const nextQuestion = await Question.findOne({
            _id: { $nin: usedQuestionIds }
        });

        return new QuestionService(nextQuestion);
    }

    get type() {
        return this.mongoose_question.type;
    }

    static async validateAnswer(answer) {
        return strategy.validate(this.mongoose_question, answer);
    }

    static async evaluateAnswer(answer) {
        return strategy.evaluate(question, answer);
    }
}

module.exports = QuestionService;