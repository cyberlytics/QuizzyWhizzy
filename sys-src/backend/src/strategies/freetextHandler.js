// handling for freetext questions
// source: https://www.npmjs.com/package/string-similarity

const stringSimilarity = require('string-similarity');

module.exports = {
    type: 'freetext',
    needsAllAnswers: false,
    // validation
    validate: (question, answer) => {
        return true;
    },
    // evaluation
    evaluate: (question, answer) => {

        answer = answer.answer.toString().toLowerCase().trim()

        const correctAnswers = new Set(question.correctAnswers.map(an => an.toLowerCase().trim()));
        const acceptedAnswers = new Set(question.acceptedAnswers.map(an => an.toLowerCase().trim()));
        const allAcceptedAnswers = new Set(correctAnswers);

        acceptedAnswers.forEach(acceptedAnswer => {
            allAcceptedAnswers.add(acceptedAnswer);
        })

        let bestSimilarity = 0;
        for(let correctAnswerElement of allAcceptedAnswers) {
            let tempSimilarity = stringSimilarity.compareTwoStrings(answer, correctAnswerElement);
            if(tempSimilarity > bestSimilarity) {
                bestSimilarity = tempSimilarity;
            }
        }

        console.log("BestSimilarity: " + bestSimilarity);

        const correctAnswerThreshold = 0.5;

        const answerScore = 100;
        let points = 0;

        const isCorrect = bestSimilarity >= correctAnswerThreshold;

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
