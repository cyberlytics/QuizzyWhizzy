const emojiGuessHandler = require('../../src/strategies/emojiGuessHandler');
const freetextHandler = require("../../src/strategies/freetextHandler");

// a test question
const testQuestion = {
    questionText: "Videospiele",
    type: 'emoji-guess',
    questionMedia: "🧑‍🚀🔪❓",
    options: "",
    correctAnswers: ["Among Us"],
    acceptedAnswers: []
}

test('Validating answers', (done) => {

    let invalidAnswer; // not initialized
    let validAnswer = "Testantwort";

    const validationOfInvalidAnswer = freetextHandler.validate(testQuestion, invalidAnswer);
    const validationOfValidAnswer = freetextHandler.validate(testQuestion, validAnswer);

    expect(validationOfInvalidAnswer).toBe(false);
    expect(validationOfValidAnswer).toBe(true);

    done();

});

test('Evaluate question with the correct answer', (done) => {

    const testAnswer = "Among Us";
    const evaluateAnswer = emojiGuessHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.toLowerCase().trim(),
        isCorrect: true, // answer is correct
        points: 5
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});

test('Evaluate question with a typo', (done) => {

    const testAnswer = "Amnog Us";
    const evaluateAnswer = emojiGuessHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.toLowerCase().trim(),
        isCorrect: true, // answer does count
        points: 5
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});

test('Evaluate question with wrong answer', (done) => {

    const testAnswer = "Minecraft";
    const evaluateAnswer = emojiGuessHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.toLowerCase().trim(),
        isCorrect: false, // answer does not count
        points: 0
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});