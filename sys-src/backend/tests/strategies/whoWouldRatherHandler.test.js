const whoWouldRatherHandler = require('../../src/strategies/whoWouldRatherHandler');

// a test question
const testQuestion = {
    questionText: "Wer würde eher bei einem Film weinen?",
    type: 'opinion-choice'
}

test('Evaluate question with all players voting for the same player', (done) => {

    const testAnswer1 = {
        playerId: 'test1',
        answer: "test1",
        isCorrect: false,
        points: 0
    }

    const testAnswer2 = {
        playerId: 'test2',
        answer: "test1",
        isCorrect: false,
        points: 0
    }

    const testAnswer3 = {
        playerId: 'test3',
        answer: "test1",
        isCorrect: false,
        points: 0
    }

    // create list of all answers
    const testAnswers = [testAnswer1, testAnswer2, testAnswer3];


    const evaluateAnswer = whoWouldRatherHandler.evaluate(testQuestion, testAnswers);

    // expected answers
    const expectedAnswer1 = {
        playerId: 'test1',
        points: 2
    }

    const expectedAnswer2 = {
        playerId: 'test2',
        points: 2
    }

    const expectedAnswer3 = {
        playerId: 'test3',
        points: 2
    }

    const expectedAnswers = [expectedAnswer1, expectedAnswer2, expectedAnswer3];

    expect(evaluateAnswer).toEqual(expectedAnswers);

    done();

});

test('Evaluate question with all players having exactly one vote', (done) => {

    const testAnswer1 = {
        playerId: 'test1',
        answer: "test1",
        isCorrect: false,
        points: 0
    }

    const testAnswer2 = {
        playerId: 'test2',
        answer: "test2",
        isCorrect: false,
        points: 0
    }

    const testAnswer3 = {
        playerId: 'test3',
        answer: "test3",
        isCorrect: false,
        points: 0
    }

    // create list of all answers
    const testAnswers = [testAnswer1, testAnswer2, testAnswer3];


    const evaluateAnswer = whoWouldRatherHandler.evaluate(testQuestion, testAnswers);

    // expected answers
    const expectedAnswer1 = {
        playerId: 'test1',
        points: 0
    }

    const expectedAnswer2 = {
        playerId: 'test2',
        points: 0
    }

    const expectedAnswer3 = {
        playerId: 'test3',
        points: 0
    }

    const expectedAnswers = [expectedAnswer1, expectedAnswer2, expectedAnswer3];

    expect(evaluateAnswer).toEqual(expectedAnswers);

    done();

});

test('Evaluate question with 2 players voting for player 1 and 1 player voting for player 3', (done) => {

    const testAnswer1 = {
        playerId: 'test1',
        answer: "test3",
        isCorrect: false,
        points: 0
    }

    const testAnswer2 = {
        playerId: 'test2',
        answer: "test1",
        isCorrect: false,
        points: 0
    }

    const testAnswer3 = {
        playerId: 'test3',
        answer: "test1",
        isCorrect: false,
        points: 0
    }

    // create list of all answers
    const testAnswers = [testAnswer1, testAnswer2, testAnswer3];


    const evaluateAnswer = whoWouldRatherHandler.evaluate(testQuestion, testAnswers);

    // expected answers
    const expectedAnswer1 = {
        playerId: 'test1',
        points: 0
    }

    const expectedAnswer2 = {
        playerId: 'test2',
        points: 1
    }

    const expectedAnswer3 = {
        playerId: 'test3',
        points: 1
    }

    const expectedAnswers = [expectedAnswer1, expectedAnswer2, expectedAnswer3];

    expect(evaluateAnswer).toEqual(expectedAnswers);

    done();

});