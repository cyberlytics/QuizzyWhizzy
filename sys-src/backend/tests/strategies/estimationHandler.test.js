const estimationHandler = require('../../src/strategies/estimationHandler');

const testQuestion = {
    questionText: "Wie viele Tasten hat ein traditionelles Klavier?",
    type: 'estimation',
    options: "",
    correctAnswers: "88"
}

test('Validating: Two example questions set, one valid, the other invalid', (done) => {

    const validAnswer1 = "134";
    const validAnswer2 = "135";
    const invalidAnswer = "1a34t";

    const example1_valid = {
        answer: validAnswer1
    }

    const example2_valid = {
        answer: validAnswer2
    }

    const example1_invalid = {
        answer: validAnswer2
    }

    const example2_invalid = {
        answer: invalidAnswer
    }

    const exampleAnswerSetValid = [example1_valid, example2_valid];
    const exampleAnswerSetInvalid = [example1_invalid, example2_invalid];

    const validatedValidSet = estimationHandler.validate(testQuestion, exampleAnswerSetValid);
    const validatedInvalidSet = estimationHandler.validate(testQuestion, exampleAnswerSetInvalid);

    expect(validatedValidSet).toBe(true);
    expect(validatedInvalidSet).toBe(false);

    done();

});

test('Evaluate question with 2 players both having the correct answer', (done) => {

    const testAnswer1 = {
        playerId: "testPlayer1",
        answer: "88",
        isCorrect: false,
        points: 0
    }
    const testAnswer2 = {
        playerId: "testPlayer2",
        answer: "88",
        isCorrect: false,
        points: 0
    }

    const allTestAnswers = [testAnswer1, testAnswer2];

    const evaluateAnswer = estimationHandler.evaluate(testQuestion, allTestAnswers);

    const expectedAnswer1 = {
        playerId: "testPlayer1",
        points: 100
    }

    const expectedAnswer2 = {
        playerId: "testPlayer2",
        points: 100
    }

    const fullExpectedAnswer = [expectedAnswer1, expectedAnswer2];

    expect(evaluateAnswer).toEqual(fullExpectedAnswer);

    done();

});

test('Evaluate question with 2 players both having a completely wrong answer', (done) => {

    const testAnswer1 = {
        playerId: "testPlayer1",
        answer: "13",
        isCorrect: false,
        points: 0
    }
    const testAnswer2 = {
        playerId: "testPlayer2",
        answer: "6",
        isCorrect: false,
        points: 0
    }

    const allTestAnswers = [testAnswer1, testAnswer2];

    const evaluateAnswer = estimationHandler.evaluate(testQuestion, allTestAnswers);

    // calculating points of better player
    const maxGettablePoints = 100;
    const maxDistanceFromSolution = 82; // solution of 88 - 6
    const pointRatioOfBetterPlayer = 1 - (75 / maxDistanceFromSolution); // 75 = 88 - 13
    const pointsOfBetterPlayer = Math.round(pointRatioOfBetterPlayer * maxGettablePoints);

    const expectedAnswer1 = {
        playerId: "testPlayer1",
        points: pointsOfBetterPlayer
    }

    const expectedAnswer2 = {
        playerId: "testPlayer2",
        points: 0
    }

    const fullExpectedAnswer = [expectedAnswer1, expectedAnswer2];

    expect(evaluateAnswer).toEqual(fullExpectedAnswer);

    done();

});

test('Evaluate question with 2 players, one correct, the other incorrect', (done) => {

    const testAnswer1 = {
        playerId: "testPlayer1",
        answer: "13",
        isCorrect: false,
        points: 0
    }
    const testAnswer2 = {
        playerId: "testPlayer2",
        answer: "88",
        isCorrect: false,
        points: 0
    }

    const allTestAnswers = [testAnswer1, testAnswer2];

    const evaluateAnswer = estimationHandler.evaluate(testQuestion, allTestAnswers);

    const expectedAnswer1 = {
        playerId: "testPlayer1",
        points: 0
    }

    const expectedAnswer2 = {
        playerId: "testPlayer2",
        points: 100
    }

    const fullExpectedAnswer = [expectedAnswer1, expectedAnswer2];

    expect(evaluateAnswer).toEqual(fullExpectedAnswer);

    done();

});

test('Evaluate question with 3 players, 2 having a completely wrong answer, 1 having no answer', (done) => {

    const testAnswer1 = {
        playerId: "testPlayer1",
        answer: "13",
        isCorrect: false,
        points: 0
    }
    const testAnswer2 = {
        playerId: "testPlayer2",
        answer: "6",
        isCorrect: false,
        points: 0
    }
    const testAnswer3 = {
        playerId: "testPlayer3",
        answer: "",
        isCorrect: false,
        points: 0
    }

    const allTestAnswers = [testAnswer1, testAnswer2, testAnswer3];

    const evaluateAnswer = estimationHandler.evaluate(testQuestion, allTestAnswers);

    // calculating points of better player
    const maxGettablePoints = 100;
    const maxDistanceFromSolution = 82; // solution of 88 - 6
    const pointRatioOfBetterPlayer = 1 - (75 / maxDistanceFromSolution); // 75 = 88 - 13
    const pointsOfBetterPlayer = Math.round(pointRatioOfBetterPlayer * maxGettablePoints);

    const expectedAnswer1 = {
        playerId: "testPlayer1",
        points: pointsOfBetterPlayer
    }

    const expectedAnswer2 = {
        playerId: "testPlayer2",
        points: 0
    }

    const expectedAnswer3 = {
        playerId: "testPlayer3",
        points: 0
    }

    const fullExpectedAnswer = [expectedAnswer1, expectedAnswer2, expectedAnswer3];

    expect(evaluateAnswer).toEqual(fullExpectedAnswer);

    done();

});