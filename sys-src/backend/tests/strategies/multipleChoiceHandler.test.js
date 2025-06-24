const multipleChoiceHandler = require('../../src/strategies/multipleChoiceHandler');


function mock_question(correctAnswers){
    question = {
        correctAnswers: correctAnswers
    }
    return question;
}

test('test for wrong answer', () => {
    var question = mock_question(['correct']);
    const result = multipleChoiceHandler.evaluate(question, 'not-correct');
    console.log("ausgabe: ", result);
    expect(result).toEqual({ isCorrect: false, points: 0 });
});

test('test for right answer', () => {
    var question = mock_question(['correct']);
    const result = multipleChoiceHandler.evaluate(question, 'correct');
    console.log("ausgabe: ", result);
    expect(result).toEqual({ isCorrect: true, points: 1 });
});

test('test for multiple right answers', () => {
    var question = mock_question(['correct1', 'correct2']);
    const result = multipleChoiceHandler.evaluate(question, ['correct1', 'correct2']);
    console.log("ausgabe: ", result);
    expect(result).toEqual({ isCorrect: true, points: 2 });
});

test('test for multiple answers possibilities with a single correct answer', () => {
    var question = mock_question(['correct1', 'correct2']);
    const result = multipleChoiceHandler.evaluate(question, ['correct1', 'correct5']);
    console.log("ausgabe: ", result);
    expect(result).toEqual({ isCorrect: false, points: 0 });
});

test('test for multiple answers possibilities with more wrong answers than right ones', () => {
    var question = mock_question(['correct1', 'correct2', 'correct3']);
    const result = multipleChoiceHandler.evaluate(question, ['incorrect1', 'incorrect2']);
    console.log("ausgabe: ", result);
    expect(result).toEqual({ isCorrect: false, points: 0 });
});
// npm test -- tests/strategies/multipleChoiceHandler.test.js