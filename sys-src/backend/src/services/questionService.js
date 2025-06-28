const Question = require('../models/Question');
const Session = require('../models/Session')
const multipleChoice = require('../strategies/multipleChoiceHandler');
const freetext = require('../strategies/freetextHandler');
const estimation = require('../strategies/estimationHandler');
const whoWouldRather = require('../strategies/whoWouldRatherHandler');
const opinionChoice = require('../strategies/opinionChoiceHandler');
const emojiGuess = require('../strategies/emojiGuessHandler');



const strategies = [multipleChoice, freetext, estimation, whoWouldRather, opinionChoice, emojiGuess];

class QuestionService {

    constructor(data){
        this.mongoose_question = data;
        this.strategy = strategies.find(s => s.type === data.type);
        if (!this.strategy) {
            throw new Error(`No strategy for question type: ${data.type}`);
        }
    }

    static async getQuestionById(questionId) {
        if (!questionId) {
            throw new Error('Question Id is required');
        }
        const question = await Question.findById(questionId);
        if (!question) {
            throw new Error('Question not found');
        }
        return new QuestionService(question);
    }

    static async getNextQuestion(askedQuestions) {
        const usedQuestionIds = Array.isArray(askedQuestions) ? askedQuestions.map(q => q.questionId) : [];

        const [nextQuestion] = await Question.aggregate([
            { $match: { _id: { $nin: usedQuestionIds } } },
            { $sample: { size: 1 } }
        ]);

        if (!nextQuestion) {
            throw new Error('No question found');
        }

        return nextQuestion;
    }

    get type() {
        return this.mongoose_question.type;
    }

    get _id() {
        return this.mongoose_question._id;
    }
    

    async validateAnswer(answer) {
        return this.strategy.validate(this.mongoose_question, answer);
    }

    async evaluateAnswer(answer) {
        console.log("answer put into function:" + JSON.stringify(answer, null, 2));
        return this.strategy.evaluate(this.mongoose_question, answer);
    }
}

module.exports = QuestionService;