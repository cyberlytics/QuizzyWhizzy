const Question = require('../models/Question');
const Session = require('../models/Session')
const multipleChoice = require('../strategies/multipleChoiceHandler');
const freetext = require('../strategies/freetextHandler');
const estimation = require('../strategies/estimationHandler');
const whoWouldRather = require('../strategies/whoWouldRatherHandler');
const opinionChoice = require('../strategies/opinionChoiceHandler');
const emojiGuess = require('../strategies/emojiGuessHandler');


// available strategys (must match available question types to properly function)
const strategies = [multipleChoice, freetext, estimation, whoWouldRather, opinionChoice, emojiGuess];

class QuestionService {
    // set the appropriate strategy
    constructor(data){
        this.mongoose_question = data;
        this.strategy = strategies.find(s => s.type === data.type);
        if (!this.strategy) {
            throw new Error(`No strategy for question type: ${data.type}`);
        }
    }

    // load question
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

    // get next question for session depending on what questions have been asked
    static async getNextQuestion(askedQuestionIds = []) {
        const allTypes = ['multiple-choice', 'freetext', 'emoji-guess', 'opinion-choice', 'estimation', 'who-would-rather'];
    
        const questionIds = askedQuestionIds.map(q => q.questionId);
        const askedQuestions = await Question.find({ _id: { $in: questionIds } }, 'type');
        
        const typeCounts = {};
        for (const type of allTypes) typeCounts[type] = 0;
        for (const q of askedQuestions) {
            if (typeCounts[q.type] !== undefined) {
                typeCounts[q.type]++;
            }
        }

    
        const minCount = Math.min(...Object.values(typeCounts));
        const leastUsedTypes = allTypes.filter(t => typeCounts[t] === minCount);
    
        const [nextQuestion] = await Question.aggregate([
            { $match: { 
                _id: { $nin: askedQuestionIds },
                type: { $in: leastUsedTypes }
            }},
            { $sample: { size: 1 } }
        ]);
    
        if (!nextQuestion) throw new Error('No question found for the selected type(s)');
    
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
    
    // evaluate answer using the appropriate strategy
    async evaluateAnswer(answer) {
        console.log("answer put into function:" + JSON.stringify(answer, null, 2));
        return this.strategy.evaluate(this.mongoose_question, answer);
    }
}

module.exports = QuestionService;