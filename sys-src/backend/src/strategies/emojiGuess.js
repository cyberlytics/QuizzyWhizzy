// handling for multiple-choice questions
module.exports = {
    type: 'emoji-guess',
    needsAllAnswers: false,
    // validation
    validate: (question, answer) => {
        return true;
    },
    // evaluation
    evaluate: (question, answer) => {
    
        return {
            isCorrect: false,
            correctlyCheckedAnswers: 0,
            points: 0
        };
    }
};
