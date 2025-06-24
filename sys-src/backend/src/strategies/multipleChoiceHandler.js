// handling for multiple-choice questions
module.exports = {
    type: 'multiple-choice',
    needsAllAnswers: false,
    // validation
    validate: (question, answer) => {
        if (!Array.isArray(answer)) {
            return false;
        }
        return true;
    },
    // evaluation
    evaluate: (question, answer) => {
        if (!Array.isArray(answer)) {
            // handling for single answer
            answer = [answer]
        }
    
        const correctAnswers = new Set(question.correctAnswers);
    
        const totalCorrect = question.correctAnswers.length;
        const answerArray = Array.from(answer);

        const correctlyCheckedAnswers = answerArray.filter(ans => correctAnswers.has(ans));
        const correctGiven = correctlyCheckedAnswers.length;
        const incorrectGiven = answerArray.filter(ans => !correctAnswers.has(ans)).length;
        return {
            isCorrect: correctGiven >= 1 && incorrectGiven === 0,
            points: Math.max(0, correctGiven - incorrectGiven)
        };
    }
};
