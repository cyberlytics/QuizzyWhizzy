const freetextHandler = require('../../src/strategies/freetextHandler');

const testQuestion = {
    questionText: "In welchem Spiel rettet man Prinzessin Peach?",
    type: 'freetext',
    options: "",
    correctAnswers: ["Super Mario Bros"],
    acceptedAnswers: ["Super Mario", "Mario Bros"]
}

test('Evaluate question with the correct answer', (done) => {

    const testAnswer = {
        playerId: 'test1',
        answer: "Super Mario Bros",
        isCorrect: false,
        points: 0
    }

    const evaluateAnswer = freetextHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.answer.toLowerCase().trim(),
        isCorrect: true,
        points: 100
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});

test('Evaluate question with an accepted answer', (done) => {

    const testAnswer = {
        playerId: 'test2',
        answer: "Super Mario",
        isCorrect: false,
        points: 0
    }

    const evaluateAnswer = freetextHandler.evaluate(testQuestion, testAnswer);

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
        answer: "Super Maroi",
        isCorrect: false,
        points: 0
    }

    const evaluateAnswer = freetextHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.answer.toLowerCase().trim(),
        isCorrect: true,
        points: 100
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});