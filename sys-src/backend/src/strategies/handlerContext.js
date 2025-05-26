// strategies
const multipleChoice = require('./strategies/multipleChoiceHandler');

const strategies = [multipleChoice];


// strategie controller
exports.validateAnswer = (question, answer) => {
    const strategy = strategies.find(s => s.type === question.type);

    if (!strategy) {
        throw new Error(`No strategy for question type: ${question.type}`);
    }
    return strategy.validate(question, answer);
};

exports.evaluateAnswer = (question, anser) => {
    const strategy = strategies.find(s => s.type === question.type);

    if (!strategy) {
        throw new Error(`No strategy for question type: ${question.type}`);
    }
    return strategy.evaluate(question, answer);
}