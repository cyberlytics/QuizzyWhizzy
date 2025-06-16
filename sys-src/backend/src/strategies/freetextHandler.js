// handling for freetext questions
module.exports = {
    type: 'freetext',
    needsAllAnswers: false,
    // validation
    validate: (question, answer) => {
        return true;
    },
    // evaluation
    evaluate: (question, answer) => {
        answer = answer.toLowerCase();

        const correctAnswers = new Set(question.correctAnswers.map(an => an.toLowerCase()));
        const answerArray = [answer];
        const correctlyCheckedAnswer = answerArray.filter(ans => correctAnswers.has(ans));
        const correctAnswer = correctlyCheckedAnswer.length;

        const answerScore = 100;
        let points = 0;

        const isCorrect = correctAnswer > 0;

        if(isCorrect) {
            points = answerScore;
        }

        return {
            isCorrect: isCorrect,
            answer,
            points
        };
    }
};
