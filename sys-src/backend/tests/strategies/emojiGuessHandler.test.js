const emojiGuessHandler = require('../../src/strategies/emojiGuessHandler');

const testQuestion = {
    questionText: "Videospiele",
    type: 'emoji-guess',
    questionMedia: "🧑‍🚀🔪❓",
    options: "",
    correctAnswers: ["Among Us"],
    acceptedAnswers: []
}

test('Evaluate question with the correct answer', (done) => {

    const testAnswer = {
        playerId: 'test1',
        answer: "Among Us",
        isCorrect: false,
        points: 0
    }

    const evaluateAnswer = emojiGuessHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.answer.toLowerCase().trim(),
        isCorrect: true,
        points: 100
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});

test('Evaluate question with an typo', (done) => {

    const testAnswer = {
        playerId: 'test1',
        answer: "Amnog Us",
        isCorrect: false,
        points: 0
    }

    const evaluateAnswer = emojiGuessHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.answer.toLowerCase().trim(),
        isCorrect: true,
        points: 100
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});