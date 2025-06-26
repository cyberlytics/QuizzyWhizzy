const opinionChoiceHandler = require('../../src/strategies/opinionChoiceHandler');

function mock_answers(answers){
    var array = []
    var counter = 0;
    for (const ans of answers){
        array.push({answer: ans, playerId: counter})
        counter++;
    }
    return array
}

test.each([
{
    input: ["red", "green", "green"],
    expected: [
    { playerId: 0, points: 0 },
    { playerId: 1, points: 5 },
    { playerId: 2, points: 5 }
    ]
},
{
    input: ["blue", "blue", "blue", "red"],
    expected: [
    { playerId: 0, points: 5 },
    { playerId: 1, points: 5 },
    { playerId: 2, points: 5 },
    { playerId: 3, points: 0 }
    ]
},
{
    input: ["red", "green", "blue"],
    expected: [
    { playerId: 0, points: 3 },
    { playerId: 1, points: 3 },
    { playerId: 2, points: 3 }
    ]
},
{
    input: ["blue", "blue", "green", "green"],
    expected: [
    { playerId: 0, points: 3 },
    { playerId: 1, points: 3 },
    { playerId: 2, points: 3 },
    { playerId: 3, points: 3 }
    ]
}
])('test evaluate with input %j', ({ input, expected }) => {
    const answers = mock_answers(input);
    const result = opinionChoiceHandler.evaluate(null, answers);
    expect(result).toEqual(expected);
});
// npm test tests/strategies/opinionChoiceHandler.test.js