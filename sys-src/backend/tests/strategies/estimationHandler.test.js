const estimationHandler = require('../../src/strategies/estimationHandler');

test('Two example questions set, one valid, the other invalid', (done) => {

    const exampleQuestion = "Wird der Test erfolgreich verlaufen?";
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

    const validatedValidSet = estimationHandler.validate(exampleQuestion, exampleAnswerSetValid);
    const validatedInvalidSet = estimationHandler.validate(exampleQuestion, exampleAnswerSetInvalid);

    expect(validatedValidSet).toBe(true);
    expect(validatedInvalidSet).toBe(false);

    done();

});