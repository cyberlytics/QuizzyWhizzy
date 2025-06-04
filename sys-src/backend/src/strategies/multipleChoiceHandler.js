// handling for multiple-choice questions
module.exports = {
    type: 'multiple-choice',
    needsAllAnswers: false,
    // validation
    validate: (question, answer) => {
        if (!Array.isArray(answer)) {
            return false;
        }
        return answer.every(a => question.options.some(o => o.value === a));
    },
    // evaluation
    evaluate: (question, answer) => {
        if (!Array.isArray(answer)) {
            return { isCorrect: false, points: 0 };
        }
    
        const correctAnswers = new Set(question.correctAnswers);
    
        const totalCorrect = question.correctAnswers.length;
        const answerArray = Array.from(answer);

        const correctlyCheckedAnswers = answerArray.filter(ans => correctAnswers.has(ans));
        const correctGiven = correctlyCheckedAnswers.length;
        const incorrectGiven = answerArray.filter(ans => !correctAnswers.has(ans)).length;

    
        const answerScore = 100 / totalCorrect;
    
        const rawScore = correctGiven * answerScore;
        const points = Math.max(0, Math.round(rawScore));
    
        return {
            isCorrect: correctGiven === totalCorrect && incorrectGiven === 0,
            correctlyCheckedAnswers,
            points
        };
    }
};
