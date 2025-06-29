const freetextHandler = require('../../src/strategies/freetextHandler');

const testQuestion = {
    questionText: "In welchem Spiel rettet man Prinzessin Peach?",
    type: 'freetext',
    options: "",
    correctAnswers: ["Super Mario Bros"],
    acceptedAnswers: ["Super Mario", "Mario Bros"]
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

    const testAnswer = "Super Mario Bros";
    const evaluateAnswer = freetextHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.toLowerCase().trim(),
        isCorrect: true,
        points: 5
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});

test('Evaluate question with an accepted answer', (done) => {

    const testAnswer = "Super Mario";
    const evaluateAnswer = freetextHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.toLowerCase().trim(),
        isCorrect: true,
        points: 5
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});

test('Evaluate question with an typo', (done) => {

    const testAnswer = "Super Maroi";
    const evaluateAnswer = freetextHandler.evaluate(testQuestion, testAnswer);

    const expectedAnswer = {
        answer: testAnswer.toLowerCase().trim(),
        isCorrect: true,
        points: 5
    }

    expect(evaluateAnswer).toEqual(expectedAnswer);

    done();

});